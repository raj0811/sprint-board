import { NextResponse } from "next/server";
import { recordHistory } from "@/lib/history";
import { removeImage } from "@/lib/image-routes";
import { resolveSprint } from "@/lib/sprint-access";

type RouteContext = { params: Promise<{ projectId: string; sprintId: string; imageId: string }> };

export async function DELETE(_request: Request, { params }: RouteContext) {
  try {
    const { projectId, sprintId, imageId } = await params;
    const resolved = await resolveSprint(projectId, sprintId);
    if ("response" in resolved) return resolved.response;
    const response = await removeImage(resolved.db, "sprints", resolved.sprint, imageId);
    if (response.ok) await recordHistory(resolved.db, { projectId: resolved.project._id, kind: "sprint", itemId: resolved.sprint._id, itemTitle: resolved.sprint.name, sprintId: resolved.sprint._id, user: resolved.user, action: "removed an image from" });
    return response;
  } catch (error) {
    console.error("Sprint image removal failed", error);
    return NextResponse.json({ error: "Unable to remove the image right now." }, { status: 500 });
  }
}
