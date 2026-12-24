import type { HistoryEntry } from "@/lib/history-types";

const show = (value: string) => value || "empty";

/** Who changed what, and when. Newest first. */
export function HistoryList({ entries }: { entries: HistoryEntry[] }) {
  if (!entries.length) return <p className="m-0 py-4 text-center text-sm text-muted">No changes recorded yet.</p>;
  return <ol className="m-0 grid max-h-96 list-none gap-3 overflow-y-auto p-0">
    {entries.map((entry) => <li key={entry.id} className="border-l-2 border-line pl-3 text-sm">
      <div className="break-words">
        <span className="mr-1.5 rounded bg-sunken px-1.5 py-px text-[11px] font-semibold text-muted">v{entry.version}</span>
        <strong className="font-semibold">{entry.userName}</strong> <span className="text-ink-soft">{entry.action} {entry.kind}</span> “{entry.itemTitle}”
      </div>
      {entry.changes.map((change) => <p key={change.field} title={`${change.field}: ${show(change.from)} → ${show(change.to)}`} className="m-0 mt-0.5 line-clamp-2 break-words text-xs text-muted">
        <span className="font-semibold text-ink-soft">{change.field}:</span> {entry.action === "deleted" ? change.from : `${show(change.from)} → ${show(change.to)}`}
      </p>)}
      <time suppressHydrationWarning dateTime={entry.at} className="text-xs text-faint">{entry.at ? new Date(entry.at).toLocaleString() : ""}</time>
    </li>)}
  </ol>;
}
