import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { getCurrentUser } from "@/lib/auth";
import { getDatabase } from "@/lib/mongodb";
import { recordHistory } from "@/lib/history";
import { canEditTask } from "@/lib/permissions";
import { findAccessibleProject } from "@/lib/project-access";
import { applyOrder, parseIdList } from "@/lib/reorder";
import { mapStatus } from "@/lib/board-data";
import { BOARD_STATUSES, columnOf, IN_PROGRESS_STATUSES } from "@/lib/status";

// Statuses other than "In progress" that share its column; reordering must not overwrite them.
const KEPT_IN_PROGRESS = new RegExp(`^(${IN_PROGRESS_STATUSES.slice(1).join("|")})$`, "i");

/**
 * Saves the board layout of one sprint after a drag:
 * body `{ sprintId, columns: { "To do": [taskId…], "In progress": […], "Done": […] } }`.
 * Each task gets its column's status and its position within the column; a Blocked, Hold,
 * Review or QA task that stays in "In progress" keeps its status.
 */
export async function PUT(request: Request, { params }: { params: Promise<{ projectId: string }> }) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Please sign in to continue." }, { status: 401 });
  const { projectId } = await params;
  try {
    const db = await getDatabase();
    const project = await findAccessibleProject(db, user.id, projectId);
    if (!project) return NextResponse.json({ error: "Project not found." }, { status: 404 });
    const body = await request.json() as { sprintId?: unknown; columns?: Record<string, unknown> };
    if (typeof body.sprintId !== "string" || !ObjectId.isValid(body.sprintId) || !body.columns || typeof body.columns !== "object") {
      return NextResponse.json({ error: "Invalid task order." }, { status: 400 });
    }
    const sprintId = new ObjectId(body.sprintId);
    const columns = BOARD_STATUSES.map((status) => [status, parseIdList(body.columns![status] ?? [])] as const);
    if (columns.some(([, ids]) => !ids)) return NextResponse.json({ error: "Invalid task order." }, { status: 400 });
    const all = columns.flatMap(([, ids]) => ids!.map(String));
    if (new Set(all).size !== all.length) return NextResponse.json({ error: "Invalid task order." }, { status: 400 });

    const scope = { projectId: project._id, sprintId };
    // Anything this drag moves to another column changes that task, so check before writing.
    const sprint = await db.collection("sprints").findOne({ _id: sprintId, projectId: project._id }, { projection: { createdBy: 1 } });
    const tasks = await db.collection("tasks").find({ ...scope, _id: { $in: columns.flatMap(([, ids]) => ids!) } }).toArray();
    const columnById = new Map(columns.flatMap(([column, ids]) => ids!.map((id) => [String(id), column] as const)));
    const moved = tasks.flatMap((task) => {
      const to = columnById.get(String(task._id))!;
      const from = mapStatus(task.status);
      return columnOf(from) === to ? [] : [{ task, from, to }];
    });
    if (moved.some(({ task }) => !canEditTask(project, sprint, task, user.id))) {
      return NextResponse.json({ error: "You can only change the status of your own or assigned tasks." }, { status: 403 });
    }
    await Promise.all(columns.map(async ([column, ids]) => {
      if (column !== "In progress") return applyOrder(db, "tasks", scope, ids!, () => ({ status: column }));
      await applyOrder(db, "tasks", scope, ids!);
      await db.collection("tasks").updateMany({ ...scope, _id: { $in: ids! }, status: { $not: KEPT_IN_PROGRESS } }, { $set: { status: column } });
    }));
    await Promise.all(moved.map(({ task, from, to }) =>
      recordHistory(db, { projectId: project._id, kind: "task", itemId: task._id, itemTitle: task.title, taskId: task._id, sprintId, user, action: "updated", changes: [{ field: "Status", from, to }] })));
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Task reorder failed", error);
    return NextResponse.json({ error: "Unable to save the task order right now." }, { status: 500 });
  }
}
