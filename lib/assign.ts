import "server-only";
import type { Document } from "mongodb";
import { isProjectAdmin, ownerIdOf } from "@/lib/team";

/** Only the project owner or an admin, the sprint's creator or the task's creator may choose who a task is assigned to. */
export function canAssignTask(project: Document, sprint: Document | null | undefined, task: Document, userId: string) {
  return ownerIdOf(project) === userId || isProjectAdmin(project, userId) || String(sprint?.createdBy ?? "") === userId || String(task.createdBy ?? "") === userId;
}
