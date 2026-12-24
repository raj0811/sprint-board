import "server-only";
import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { getCurrentUser } from "@/lib/auth";
import { getDatabase } from "@/lib/mongodb";
import { findAccessibleProject } from "@/lib/project-access";
import { canEditTask } from "@/lib/permissions";
import { TASK_STATUSES } from "@/lib/status";

export const SUBTASK_STATUSES: string[] = [...TASK_STATUSES];

/** Resolves the signed-in user and a task they can access, or an error response. */
export async function resolveTask(projectId: string, taskId: string) {
  const user = await getCurrentUser();
  if (!user) return { response: NextResponse.json({ error: "Please sign in to continue." }, { status: 401 }) };
  if (!ObjectId.isValid(taskId)) return { response: NextResponse.json({ error: "Task not found." }, { status: 404 }) };
  const db = await getDatabase();
  const project = await findAccessibleProject(db, user.id, projectId);
  if (!project) return { response: NextResponse.json({ error: "Project not found." }, { status: 404 }) };
  const task = await db.collection("tasks").findOne({ _id: new ObjectId(taskId), projectId: project._id });
  if (!task) return { response: NextResponse.json({ error: "Task not found." }, { status: 404 }) };
  const sprint = task.sprintId ? await db.collection("sprints").findOne({ _id: new ObjectId(String(task.sprintId)) }, { projection: { createdBy: 1, name: 1 } }) : null;
  return { db, user, project, task, sprint };
}

/** Like `resolveTask`, but only for people allowed to change the task. */
export async function resolveEditableTask(projectId: string, taskId: string) {
  const resolved = await resolveTask(projectId, taskId);
  if ("response" in resolved || canEditTask(resolved.project, resolved.sprint, resolved.task, resolved.user.id)) return resolved;
  return { response: NextResponse.json({ error: "Only the project owner, the task or sprint creator, or the assignee can change this task." }, { status: 403 }) };
}
