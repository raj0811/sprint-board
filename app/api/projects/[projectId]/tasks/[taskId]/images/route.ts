import { NextResponse } from "next/server";
import { appendImages } from "@/lib/image-routes";
import { recordHistory } from "@/lib/history";
import { resolveEditableTask } from "@/lib/task-access";

type RouteContext = { params: Promise<{ projectId: string; taskId: string }> };

/** Attaches images to the task. Multipart form with one or more `image` files. */
export async function POST(request: Request, { params }: RouteContext) {
  try {
    const { projectId, taskId } = await params;
    const resolved = await resolveEditableTask(projectId, taskId);
    if ("response" in resolved) return resolved.response;
    const response = await appendImages(request, resolved.db, "tasks", resolved.task, resolved.user.id);
    if (response.ok) await recordHistory(resolved.db, { projectId: resolved.project._id, kind: "task", itemId: resolved.task._id, itemTitle: resolved.task.title, taskId: resolved.task._id, sprintId: resolved.task.sprintId, user: resolved.user, action: "added images to" });
    return response;
  } catch (error) {
    console.error("Task image upload failed", error);
    return NextResponse.json({ error: "Unable to attach images right now." }, { status: 500 });
  }
}
