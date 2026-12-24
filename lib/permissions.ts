import "server-only";
import type { Document } from "mongodb";
import { isProjectAdmin, ownerIdOf } from "@/lib/team";

const is = (value: unknown, userId: string) => String(value ?? "") === userId;

/** The project owner or the sprint's creator. */
export function canEditSprint(project: Document, sprint: Document | null | undefined, userId: string) {
  return ownerIdOf(project) === userId || is(sprint?.createdBy, userId);
}

/** A project admin, whoever can edit the sprint it is in, the task's creator, or the person it's assigned to. */
export function canEditTask(project: Document, sprint: Document | null | undefined, task: Document, userId: string) {
  return isProjectAdmin(project, userId) || canEditSprint(project, sprint, userId) || is(task.createdBy, userId) || is(task.assigneeId, userId);
}

/** Whoever can edit the parent task, or the subtask's creator. */
export function canEditSubtask(project: Document, sprint: Document | null | undefined, task: Document, subtask: Document, userId: string) {
  return canEditTask(project, sprint, task, userId) || is(subtask.createdBy, userId);
}
