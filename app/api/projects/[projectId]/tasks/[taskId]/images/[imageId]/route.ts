import { NextResponse } from "next/server";
import { removeImage } from "@/lib/image-routes";
import { recordHistory } from "@/lib/history";
import { resolveEditableTask } from "@/lib/task-access";

type RouteContext = { params: Promise<{ projectId: string; taskId: string; imageId: string }> };

export async function DELETE(_request: Request, { params }: RouteContext) {
  try {
    const { projectId, taskId, imageId } = await params;
    const resolved = await resolveEditableTask(projectId, taskId);
    if ("response" in resolved) return resolved.response;
    const response = await removeImage(resolved.db, "tasks", resolved.task, imageId);
    if (response.ok) await recordHistory(resolved.db, { projectId: resolved.project._id, kind: "task", itemId: resolved.task._id, itemTitle: resolved.task.title, taskId: resolved.task._id, sprintId: resolved.task.sprintId, user: resolved.user, action: "removed an image from" });
    return response;
  } catch (error) {
    console.error("Task image removal failed", error);
    return NextResponse.json({ error: "Unable to remove the image right now." }, { status: 500 });
  }
}
