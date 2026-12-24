import { NextResponse } from "next/server";
import type { Document } from "mongodb";
import { getCurrentUser } from "@/lib/auth";
import { objectIdOrString, text } from "@/lib/board-data";
import { getDatabase } from "@/lib/mongodb";

const LIMIT = 20;

/** Tasks matching `?q=` (title or key) across every project the signed-in user can open. */
export async function GET(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Please sign in to continue." }, { status: 401 });
  const query = (new URL(request.url).searchParams.get("q") ?? "").trim().slice(0, 100);
  if (!query) return NextResponse.json({ results: [] });

  try {
    const db = await getDatabase();
    const userIds = objectIdOrString(user.id);
    const projects = await db.collection("projects").find({
      $or: [{ ownerId: { $in: userIds } }, { userId: { $in: userIds } }, { owner_id: { $in: userIds } }, { memberIds: { $in: userIds } }],
    } as Document, { projection: { name: 1, title: 1 } }).toArray();
    const names = new Map(projects.map((project) => [String(project._id), text(project.name ?? project.title, "Untitled project")]));

    // Treat the typed text literally, not as a regular expression.
    const match = { $regex: query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), $options: "i" };
    const tasks = await db.collection("tasks").find(
      {
        projectId: { $in: projects.flatMap((project) => objectIdOrString(String(project._id))) },
        $or: [{ title: match }, { name: match }, { key: match }, { issueKey: match }],
      },
      { projection: { title: 1, name: 1, key: 1, issueKey: 1, projectId: 1 } },
    ).sort({ updatedAt: -1, createdAt: -1 }).limit(LIMIT).toArray();

    return NextResponse.json({
      results: tasks.map((task) => ({
        id: String(task._id),
        key: text(task.key ?? task.issueKey),
        title: text(task.title ?? task.name, "Untitled task"),
        project: names.get(String(task.projectId)) ?? "",
      })),
    });
  } catch (error) {
    console.error("Task search failed", error);
    return NextResponse.json({ error: "Unable to search right now." }, { status: 500 });
  }
}
