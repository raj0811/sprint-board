import "server-only";
import { ObjectId, type Db, type Document } from "mongodb";
import type { HistoryChange, HistoryEntry, HistoryKind } from "@/lib/history-types";

type Entry = {
  projectId: ObjectId;
  kind: HistoryKind;
  itemId: unknown;
  itemTitle: unknown;
  /** Set for tasks and subtasks, so their entries show in the task and sprint history. */
  taskId?: unknown;
  sprintId?: unknown;
  user: { id: string; name: string; email: string };
  action: string;
  changes?: HistoryChange[];
};

const asText = (value: unknown) => (value instanceof Date ? value.toISOString().slice(0, 10) : String(value ?? "")).slice(0, 2000);

/** The fields that actually differ, as readable before/after text. `fields` maps stored name → label. */
export function changesBetween(before: Document, updates: Document, fields: Record<string, string>): HistoryChange[] {
  return Object.entries(fields).flatMap(([name, field]) => {
    if (!(name in updates)) return [];
    const from = asText(before[name]);
    const to = asText(updates[name]);
    return from === to ? [] : [{ field, from, to }];
  });
}

/** What a deleted item held, so its history still has the content. */
export function snapshotOf(item: Document, fields: Record<string, string>): HistoryChange[] {
  return changesBetween(item, Object.fromEntries(Object.keys(fields).map((name) => [name, ""])), fields);
}

export const TASK_FIELDS = { title: "Title", description: "Description", startDate: "Start date", deadline: "Deadline", status: "Status", assigneeName: "Assignee" };

/** Appends one entry. A logging failure never fails the change that was already saved. */
export async function recordHistory(db: Db, { user, itemId, itemTitle, taskId, sprintId, changes = [], ...entry }: Entry) {
  try {
    await db.collection("history").insertOne({
      ...entry,
      itemId: String(itemId),
      itemTitle: asText(itemTitle),
      taskId: taskId ? String(taskId) : null,
      sprintId: sprintId ? String(sprintId) : null,
      changes,
      userId: user.id,
      userName: user.name || user.email,
      at: new Date(),
    });
  } catch (error) {
    console.error("History could not be recorded", error);
  }
}

/** Newest first. Each item's entries are numbered v1, v2 … in the order they happened. */
export async function listHistory(db: Db, projectId: ObjectId, filter: Document): Promise<HistoryEntry[]> {
  const docs = await db.collection("history").find({ projectId, ...filter }).sort({ at: 1, _id: 1 }).toArray();
  // Number from each item's first entry, even ones the filter leaves out (e.g. made in an earlier sprint).
  const all = await db.collection("history").find({ projectId, itemId: { $in: docs.map((doc) => doc.itemId) } }, { projection: { itemId: 1 } }).sort({ at: 1, _id: 1 }).toArray();
  const counts = new Map<string, number>();
  const versions = new Map(all.map((doc) => {
    const version = (counts.get(doc.itemId) ?? 0) + 1;
    counts.set(doc.itemId, version);
    return [String(doc._id), version];
  }));
  return docs.reverse().map((doc) => ({
    id: String(doc._id),
    version: versions.get(String(doc._id)) ?? 1,
    kind: doc.kind,
    itemTitle: doc.itemTitle,
    action: doc.action,
    changes: doc.changes ?? [],
    userName: doc.userName,
    at: doc.at instanceof Date ? doc.at.toISOString() : "",
  }));
}
