import "server-only";
import type { Db, Document } from "mongodb";

export type ProjectStats = { sprintsDone: number; sprintsTotal: number; featuresDone: number; featuresTotal: number };

const DONE = ["done", "complete", "completed"];

/**
 * Sprint and feature totals per project, keyed by project id.
 * A sprint counts as completed when it is marked so, or when it has tasks and every one of them is done.
 */
export async function getProjectStats(db: Db, projectRefs: unknown[]) {
  const filter: Document = { projectId: { $in: projectRefs } };
  const [sprints, tasks, features] = await Promise.all([
    db.collection("sprints").find(filter, { projection: { projectId: 1, status: 1 } }).toArray(),
    db.collection("tasks").find(filter, { projection: { sprintId: 1, status: 1 } }).toArray(),
    db.collection("features").find(filter, { projection: { projectId: 1, done: 1 } }).toArray(),
  ]);
  const isDone = (status: unknown) => DONE.includes(String(status ?? "").toLowerCase());

  // sprint id -> whether all of its tasks are done (absent when it has no tasks)
  const allDone = new Map<string, boolean>();
  for (const task of tasks) {
    if (!task.sprintId) continue;
    const key = String(task.sprintId);
    allDone.set(key, (allDone.get(key) ?? true) && isDone(task.status));
  }

  const stats = new Map<string, ProjectStats>();
  const entry = (projectId: unknown) => {
    const key = String(projectId);
    let value = stats.get(key);
    if (!value) stats.set(key, value = { sprintsDone: 0, sprintsTotal: 0, featuresDone: 0, featuresTotal: 0 });
    return value;
  };
  for (const sprint of sprints) {
    const value = entry(sprint.projectId);
    value.sprintsTotal += 1;
    if (isDone(sprint.status) || allDone.get(String(sprint._id))) value.sprintsDone += 1;
  }
  for (const feature of features) {
    const value = entry(feature.projectId);
    value.featuresTotal += 1;
    if (feature.done === true) value.featuresDone += 1;
  }
  return stats;
}
