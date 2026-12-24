"use client";

import { useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/ui/icon";

type Result = { id: string; key: string; title: string; project: string };
type Found = { query: string; results: Result[]; error?: string };
type SidebarSearchProps = {
  collapsed: boolean;
  onExpand: () => void;
  /** Opens the mobile drawer, so Ctrl+K works on narrow screens too. */
  onOpen: () => void;
  onNavigate: () => void;
};

export function SidebarSearch({ collapsed, onExpand, onOpen, onNavigate }: SidebarSearchProps) {
  const router = useRouter();
  const input = useRef<HTMLInputElement>(null);
  const [value, setValue] = useState("");
  const [focused, setFocused] = useState(false);
  const [active, setActive] = useState(0);
  const [found, setFound] = useState<Found | null>(null);
  const query = value.trim();
  const current = found?.query === query ? found : null;
  const results = current?.results ?? [];

  function focusInput() {
    const desktop = window.matchMedia("(min-width: 1024px)").matches;
    if (!desktop) onOpen();
    else if (collapsed) onExpand();
    // Wait a frame so a collapsed input is visible before focusing it.
    requestAnimationFrame(() => input.current?.focus());
  }

  // Ctrl/⌘+K jumps to the search box.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && !event.shiftKey && !event.altKey && event.key.toLowerCase() === "k") {
        event.preventDefault();
        focusInput();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  // Search shortly after typing stops; a newer query cancels the older request.
  useEffect(() => {
    if (!query) return;
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`, { signal: controller.signal });
        const body = await response.json() as { results?: Result[]; error?: string };
        setFound({ query, results: body.results ?? [], error: response.ok ? undefined : body.error ?? "Unable to search right now." });
      } catch {
        if (!controller.signal.aborted) setFound({ query, results: [], error: "Could not connect. Please try again." });
      }
    }, 200);
    return () => { clearTimeout(timer); controller.abort(); };
  }, [query]);

  function reset() {
    setValue("");
    input.current?.blur();
    onNavigate();
  }

  function onKeyDown(event: ReactKeyboardEvent<HTMLInputElement>) {
    if (event.key === "Escape") {
      // First Escape clears the search; only an empty box lets it reach the drawer.
      if (value) { event.stopPropagation(); setValue(""); } else input.current?.blur();
    } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (results.length) setActive((index) => (index + (event.key === "ArrowDown" ? 1 : results.length - 1)) % results.length);
    } else if (event.key === "Enter" && results[active]) {
      router.push(`/tasks/${results[active].id}`);
      reset();
    }
  }

  return <div className={`relative shrink-0 px-3 pt-1 ${collapsed ? "lg:px-0" : ""}`}>
    {collapsed && <button onClick={focusInput} className="mx-auto hidden size-10 place-items-center rounded-lg text-muted hover:bg-canvas hover:text-ink lg:grid" aria-label="Search tasks" title="Search tasks (Ctrl+K)"><Icon name="search" size={18} /></button>}
    <label className={`flex h-11 items-center gap-2 rounded-xl border border-line bg-canvas px-3 text-muted focus-within:border-brand-500 focus-within:ring-2 focus-within:ring-brand-100 ${collapsed ? "lg:hidden" : ""}`}>
      <Icon name="search" size={17} className="shrink-0" />
      <input ref={input} value={value} onChange={(event) => { setValue(event.target.value); setActive(0); }} onKeyDown={onKeyDown} onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
        aria-label="Search sprint tasks" placeholder="Search sprint tasks" autoComplete="off" className="min-w-0 flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-muted" />
      <kbd className="shrink-0 rounded-md border border-line bg-surface px-1.5 py-0.5 font-mono text-[11px] font-semibold text-ink-soft">Ctrl K</kbd>
    </label>
    {focused && query && <div onMouseDown={(event) => event.preventDefault()} className={`absolute inset-x-3 top-full z-20 mt-1 max-h-80 overflow-y-auto rounded-xl border border-line-strong bg-surface p-1 shadow-xl ${collapsed ? "lg:hidden" : ""}`}>
      {results.length
        ? <ul>{results.map((result, index) => <li key={result.id}>
            <Link href={`/tasks/${result.id}`} onClick={reset} onMouseEnter={() => setActive(index)} className={`block rounded-lg px-2.5 py-2 ${index === active ? "bg-brand-50" : ""}`}>
              <span className="block truncate text-sm font-medium text-ink">{result.title}</span>
              <span className="block truncate text-xs text-muted">{[result.key, result.project].filter(Boolean).join(" · ")}</span>
            </Link>
          </li>)}</ul>
        : <p role="status" className="px-2.5 py-2 text-xs text-muted">{!current ? "Searching…" : current.error ?? "No tasks found."}</p>}
    </div>}
  </div>;
}
