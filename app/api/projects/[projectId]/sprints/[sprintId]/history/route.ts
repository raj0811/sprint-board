import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { getCurrentUser } from "@/lib/auth";
import { listHistory } from "@/lib/history";
import { getDatabase } from "@/lib/mongodb";
import { findAccessibleProject } from "@/lib/project-access";

/** Changes to a sprint and to the tasks and subtasks in it. Readable by everyone on the project. */
export async function GET(_request: Request, { params }: { params: Promise<{ projectId: string; sprintId: string }> }) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Please sign in to continue." }, { status: 401 });
  const { projectId, sprintId } = await params;
  if (!ObjectId.isValid(sprintId)) return NextResponse.json({ error: "Sprint not found." }, { status: 404 });
  try {
    const db = await getDatabase();
    const project = await findAccessibleProject(db, user.id, projectId);
    if (!project) return NextResponse.json({ error: "Project not found." }, { status: 404 });
    return NextResponse.json({ entries: await listHistory(db, project._id, { sprintId }) });
  } catch (error) {
    console.error("History load failed", error);
    return NextResponse.json({ error: "Unable to load the history right now." }, { status: 500 });
  }
}
