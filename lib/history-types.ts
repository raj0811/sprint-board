// Client-safe history shapes.
export type HistoryKind = "sprint" | "task" | "subtask";
export type HistoryChange = { field: string; from: string; to: string };
export type HistoryEntry = { id: string; version: number; kind: HistoryKind; itemTitle: string; action: string; changes: HistoryChange[]; userName: string; at: string };
