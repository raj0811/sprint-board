"use client";

import { useEffect, useState } from "react";
import { HistoryList } from "@/components/history-list";
import { Icon } from "@/components/ui/icon";
import type { HistoryEntry } from "@/lib/history-types";

/** Full-screen panel with the changes made to a sprint and its tasks. */
export function SprintHistory({ projectId, sprintId, name, onClose }: { projectId: string; sprintId: string; name: string; onClose: () => void }) {
  const [result, setResult] = useState<{ entries?: HistoryEntry[]; error?: string } | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch(`/api/projects/${projectId}/sprints/${sprintId}/history`)
      .then((response) => response.json() as Promise<{ entries?: HistoryEntry[]; error?: string }>)
      .catch(() => ({ error: "Could not connect. Please try again." }))
      .then((body) => { if (!cancelled) setResult(body); });
    return () => { cancelled = true; };
  }, [projectId, sprintId]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return <div className="fixed inset-0 z-[60] flex items-end justify-center bg-overlay backdrop-blur-[2px] sm:items-center sm:p-5" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <div role="dialog" aria-modal="true" aria-label={`History of ${name}`} className="w-full rounded-t-3xl bg-surface p-5 shadow-xl sm:max-w-lg sm:rounded-2xl">
      <div className="mb-4 flex items-center gap-3">
        <h2 className="m-0 min-w-0 flex-1 truncate text-lg font-semibold">History · {name}</h2>
        <button onClick={onClose} className="grid size-9 place-items-center rounded-lg text-muted hover:bg-canvas" aria-label="Close"><Icon name="close" /></button>
      </div>
      {!result ? <p className="m-0 py-4 text-center text-sm text-muted">Loading…</p>
        : result.entries ? <HistoryList entries={result.entries} />
        : <p role="alert" className="m-0 py-4 text-center text-sm text-danger-ink">{result.error}</p>}
    </div>
  </div>;
}
