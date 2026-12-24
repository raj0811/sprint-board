import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { canAssignTask } from "@/lib/assign";
import { ownerIdOf } from "@/lib/team";
import { changesBetween, recordHistory, snapshotOf, TASK_FIELDS } from "@/lib/history";
import { resolveEditableTask } from "@/lib/task-access";
import { TASK_STATUSES } from "@/lib/status";
import { dateRangeIsValid, isValidDateOnly } from "@/lib/date-validation";

type RouteContext = { params: Promise<{ projectId: string; taskId: string }> };

export async function PATCH(request: Request, context: RouteContext) {
  try {
    const { projectId, taskId } = await context.params;
    const resolved = await resolveEditableTask(projectId, taskId);
    if ("response" in resolved) return resolved.response;
    const body = await request.json() as { title?: string; description?: string; status?: string; startDate?: string; deadline?: string; sprintId?: string; assigneeId?: string };
    const updates: Record<string, string | Date | ObjectId | null> = { updatedAt: new Date() };
    if (body.title !== undefined) {
      const title = body.title.trim();
      if (!title) return NextResponse.json({ error: "Task title cannot be empty." }, { status: 400 });
      updates.title = title;
    }
    if (body.description !== undefined) updates.description = body.description.trim();
    if (body.startDate !== undefined && !isValidDateOnly(body.startDate)) return NextResponse.json({ error: "Enter a valid start date." }, { status: 400 });
    if (body.deadline !== undefined && !isValidDateOnly(body.deadline)) return NextResponse.json({ error: "Enter a valid deadline." }, { status: 400 });
    const storedStart = resolved.task.startDate instanceof Date ? resolved.task.startDate.toISOString().slice(0, 10) : typeof resolved.task.startDate === "string" ? resolved.task.startDate : "";
    const storedDeadline = resolved.task.deadline instanceof Date ? resolved.task.deadline.toISOString().slice(0, 10) : typeof resolved.task.deadline === "string" ? resolved.task.deadline : typeof resolved.task.dueDate === "string" ? resolved.task.dueDate : "";
    const nextStart = body.startDate !== undefined ? body.startDate : storedStart;
    const nextDeadline = body.deadline !== undefined ? body.deadline : storedDeadline;
    if (!dateRangeIsValid(nextStart, nextDeadline)) return NextResponse.json({ error: "Deadline must be on or after the start date." }, { status: 400 });
    if (body.startDate !== undefined) updates.startDate = body.startDate || null;
    if (body.deadline !== undefined) updates.deadline = body.deadline || null;
    if (body.status !== undefined) {
      if (!(TASK_STATUSES as readonly string[]).includes(body.status)) return NextResponse.json({ error: "Choose a valid task status." }, { status: 400 });
      updates.status = body.status;
    }
    if (body.assigneeId !== undefined) {
      if (!canAssignTask(resolved.project, resolved.sprint, resolved.task, resolved.user.id)) {
        return NextResponse.json({ error: "Only the project owner, sprint creator or task creator can assign this task." }, { status: 403 });
      }
      if (body.assigneeId === "") {
        updates.assigneeId = null;
        updates.assigneeName = "Unassigned";
      } else {
        const memberIds = Array.isArray(resolved.project.memberIds) ? resolved.project.memberIds.map(String) : [];
        const inTeam = ObjectId.isValid(body.assigneeId) && [ownerIdOf(resolved.project), ...memberIds].includes(body.assigneeId);
        const assignee = inTeam ? await resolved.db.collection("users").findOne({ _id: new ObjectId(body.assigneeId) }, { projection: { name: 1, email: 1 } }) : null;
        if (!assignee) return NextResponse.json({ error: "Choose someone from this project's team." }, { status: 400 });
        updates.assigneeId = assignee._id;
        updates.assigneeName = String(assignee.name || assignee.email || "Unknown");
      }
    }
    let movedTo: { _id: ObjectId; name?: string } | null = null;
    if (body.sprintId !== undefined) {
      // Move the task to another sprint of the same project.
      const target = ObjectId.isValid(body.sprintId)
        ? await resolved.db.collection("sprints").findOne({ _id: new ObjectId(body.sprintId), projectId: resolved.project._id }, { projection: { name: 1 } })
        : null;
      if (!target) return NextResponse.json({ error: "Choose a sprint from this project." }, { status: 400 });
      updates.sprintId = target._id;
      movedTo = target;
    }
    await resolved.db.collection("tasks").updateOne({ _id: resolved.task._id }, { $set: updates });
    const changes = changesBetween(resolved.task, updates, TASK_FIELDS);
    if (movedTo && String(movedTo._id) !== String(resolved.task.sprintId)) changes.push({ field: "Sprint", from: String(resolved.sprint?.name ?? ""), to: String(movedTo.name ?? "") });
    if (changes.length) {
      await recordHistory(resolved.db, { projectId: resolved.project._id, kind: "task", itemId: resolved.task._id, itemTitle: updates.title ?? resolved.task.title, taskId: resolved.task._id, sprintId: updates.sprintId ?? resolved.task.sprintId, user: resolved.user, action: "updated", changes });
    }
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Task update failed", error);
    return NextResponse.json({ error: "Unable to update the task right now." }, { status: 500 });
  }
}

export async function DELETE(request: Request, context: RouteContext) {
  try {
    const { projectId, taskId } = await context.params;
    const resolved = await resolveEditableTask(projectId, taskId);
    if ("response" in resolved) return resolved.response;
    await Promise.all([
      resolved.db.collection("tasks").deleteOne({ _id: resolved.task._id }),
      resolved.db.collection("subtasks").deleteMany({ taskId: resolved.task._id }),
      resolved.db.collection("comments").deleteMany({ taskId: resolved.task._id }),
      resolved.db.collection("canvases").deleteMany({ taskId: resolved.task._id }),
    ]);
    await recordHistory(resolved.db, { projectId: resolved.project._id, kind: "task", itemId: resolved.task._id, itemTitle: resolved.task.title, taskId: resolved.task._id, sprintId: resolved.task.sprintId, user: resolved.user, action: "deleted", changes: snapshotOf(resolved.task, TASK_FIELDS) });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Task deletion failed", error);
    return NextResponse.json({ error: "Unable to delete the task right now." }, { status: 500 });
  }
}
