"use client";

import { useState, useSyncExternalStore } from "react";
import type { Task } from "@/lib/board-data";
import { daysUntil } from "@/lib/format";
import { columnOf, IN_PROGRESS_STATUSES } from "@/lib/status";

// Colour-blind-checked in both themes; "To do" is deliberately neutral. The legend names every slice.
const slices = [
  { label: "Done", color: "fill-[#008300]", dot: "bg-[#008300]" },
  { label: "In progress", color: "fill-[#2a78d6] dark:fill-[#3987e5]", dot: "bg-[#2a78d6] dark:bg-[#3987e5]" },
  { label: "Overdue", color: "fill-[#e34948] dark:fill-[#e66767]", dot: "bg-[#e34948] dark:bg-[#e66767]" },
  { label: "To do", color: "fill-faint", dot: "bg-faint" },
] as const;

const noSubscribe = () => () => {};

/** A point on the pie's edge; `turn` runs 0 → 1 clockwise from 12 o'clock. */
function point(turn: number) {
  const angle = turn * 2 * Math.PI - Math.PI / 2;
  return `${50 + 50 * Math.cos(angle)} ${50 + 50 * Math.sin(angle)}`;
}

/** Pie of the sprint's tasks by status. An unfinished task past its due date counts only as "Overdue". */
export function SprintPie({ tasks }: { tasks: Task[] }) {
  const [hovered, setHovered] = useState<string | null>(null);
  // "Overdue" depends on the viewer's date, so draw only in the browser.
  const inBrowser = useSyncExternalStore(noSubscribe, () => true, () => false);
  if (!inBrowser || !tasks.length) return null;

  const bucket = (task: Task) => {
    if (task.status === "Done") return "Done";
    const days = task.deadline ? daysUntil(task.deadline) : null;
    return days !== null && days < 0 ? "Overdue" : columnOf(task.status);
  };
  const data = slices.map((slice) => {
    const count = tasks.filter((task) => bucket(task) === slice.label).length;
    return { ...slice, count, percent: Math.round((count / tasks.length) * 100) };
  });
  // What the "In progress" slice is made of, shown in the legend when any task is blocked, in review etc.
  const inProgress = tasks.filter((task) => bucket(task) === "In progress");
  const breakdown = inProgress.some((task) => task.status !== "In progress")
    ? IN_PROGRESS_STATUSES.map((status) => ({ status, count: inProgress.filter((task) => task.status === status).length })).filter((item) => item.count)
    : [];
  const shown = data.filter((slice) => slice.count);
  const before = (index: number) => shown.slice(0, index).reduce((sum, slice) => sum + slice.count, 0) / tasks.length;
  const arcs = shown.map((slice, index) => ({ ...slice, start: before(index), end: before(index + 1) }));
  const paint = (label: string, color: string) => `${color} stroke-surface transition-opacity ${hovered && hovered !== label ? "opacity-35" : ""}`;

  return <figure className="m-0 mt-3 flex flex-wrap items-center gap-x-8 gap-y-4 rounded-2xl border border-line bg-surface p-4 shadow-sm sm:p-5">
    <figcaption className="w-full text-sm font-semibold">Task status</figcaption>
    <svg viewBox="-1 -1 102 102" role="img" aria-label={data.map((slice) => `${slice.label}: ${slice.count}`).join(", ")} className="size-36 shrink-0">
      {arcs.map((arc) => {
        const hover = { onMouseEnter: () => setHovered(arc.label), onMouseLeave: () => setHovered(null), className: paint(arc.label, arc.color) };
        const title = <title>{`${arc.label}: ${arc.count} of ${tasks.length} (${arc.percent}%)`}</title>;
        // An arc can't start and end at the same point, so a lone slice is a circle.
        return arcs.length === 1
          ? <circle key={arc.label} cx="50" cy="50" r="50" {...hover}>{title}</circle>
          : <path key={arc.label} d={`M50 50 L${point(arc.start)} A50 50 0 ${arc.end - arc.start > 0.5 ? 1 : 0} 1 ${point(arc.end)} Z`} strokeWidth="1.5" strokeLinejoin="round" {...hover}>{title}</path>;
      })}
    </svg>
    <ul className="grid min-w-52 gap-1 text-sm">
      {data.map((slice) => <li key={slice.label} onMouseEnter={() => setHovered(slice.label)} onMouseLeave={() => setHovered(null)} className={`flex flex-wrap items-center gap-x-2 rounded-md px-2 py-1 ${hovered === slice.label ? "bg-canvas" : ""}`}>
        <span className={`size-2.5 shrink-0 rounded-[3px] ${slice.dot}`} />
        <span className="flex-1 text-ink-soft">{slice.label}</span>
        <strong className="font-semibold tabular-nums">{slice.count}</strong>
        <span className="w-10 text-right text-xs tabular-nums text-muted">{slice.percent}%</span>
        {slice.label === "In progress" && breakdown.length > 0 && <span className="w-full pl-[1.125rem] text-xs text-muted">{breakdown.map((item) => `${item.status} ${item.count}`).join(" · ")}</span>}
      </li>)}
    </ul>
  </figure>;
}
