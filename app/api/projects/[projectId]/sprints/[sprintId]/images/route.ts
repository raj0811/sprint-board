import { NextResponse } from "next/server";
import { recordHistory } from "@/lib/history";
import { appendImages } from "@/lib/image-routes";
import { resolveSprint } from "@/lib/sprint-access";

type RouteContext = { params: Promise<{ projectId: string; sprintId: string }> };

/** Attaches images to the sprint. Multipart form with one or more `image` files. */
export async function POST(request: Request, { params }: RouteContext) {
  try {
    const { projectId, sprintId } = await params;
    const resolved = await resolveSprint(projectId, sprintId);
    if ("response" in resolved) return resolved.response;
    const response = await appendImages(request, resolved.db, "sprints", resolved.sprint, resolved.user.id);
    if (response.ok) await recordHistory(resolved.db, { projectId: resolved.project._id, kind: "sprint", itemId: resolved.sprint._id, itemTitle: resolved.sprint.name, sprintId: resolved.sprint._id, user: resolved.user, action: "added images to" });
    return response;
  } catch (error) {
    console.error("Sprint image upload failed", error);
    return NextResponse.json({ error: "Unable to attach images right now." }, { status: 500 });
  }
}
