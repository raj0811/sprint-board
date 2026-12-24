// Client-safe task status definitions.

/** Statuses that live in the "In progress" column of the board. */
export const IN_PROGRESS_STATUSES = ["In progress", "Blocked", "Hold", "Review", "QA"] as const;
export const TASK_STATUSES = ["To do", "In progress", "Done", "Blocked", "Hold", "Review", "QA"] as const;
export const BOARD_STATUSES = ["To do", "In progress", "Done"] as const;

export type TaskStatus = (typeof TASK_STATUSES)[number];
export type BoardStatus = (typeof BOARD_STATUSES)[number];

/** The board column a status belongs to. */
export function columnOf(status: TaskStatus): BoardStatus {
  return status === "To do" || status === "Done" ? status : "In progress";
}
