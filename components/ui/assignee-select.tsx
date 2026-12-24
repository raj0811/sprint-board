"use client";

import { createContext, useState } from "react";
import type { Task } from "@/lib/board-data";
import { Avatar } from "@/components/ui/avatar";
import { Icon } from "@/components/ui/icon";
import { initialsOf } from "@/lib/format";

export type Assignable = { id: string; name: string };
/** Saves the choice ("" unassigns); resolves to an error message, or null when saved. */
export type Assign = (task: Task, assigneeId: string) => Promise<string | null>;

/** Lets the board's cards and rows assign tasks without passing these through every level. */
export const AssignContext = createContext<{ members: Assignable[]; onAssign: Assign }>({ members: [], onAssign: async () => null });

/** A dropdown for people allowed to assign the task; just the name for everyone else. */
export function AssigneeSelect({ task, members, onAssign }: { task: Task; members: Assignable[]; onAssign: Assign }) {
  // Show the new choice right away, until the server data catches up.
  const [choice, setChoice] = useState<{ from: string; to: string } | null>(null);
  const value = choice && choice.from === task.assigneeId ? choice.to : task.assigneeId;
  const member = members.find((item) => item.id === value);
  const assigned = value !== "" || task.assignee !== "Unassigned";
  const name = member?.name ?? (value === task.assigneeId ? task.assignee : "Unassigned");
  const avatar = assigned && <Avatar initials={initialsOf(name)} color={task.color} size="sm" />;

  if (!task.canAssign) {
    return <span className="flex min-w-0 items-center gap-1.5 text-xs text-muted">{avatar}<span className="truncate">{assigned ? name : "Unassigned"}</span></span>;
  }

  async function change(to: string) {
    setChoice({ from: task.assigneeId, to });
    if (await onAssign(task, to)) setChoice(null);
  }

  return <span className="flex min-w-0 items-center gap-1.5">
    {avatar}
    <span className="relative inline-flex min-w-0">
      <select aria-label={`Assign ${task.title}`} value={member ? value : assigned ? "current" : ""} onChange={(event) => change(event.target.value)} className="h-8 max-w-40 appearance-none truncate rounded-lg border border-line bg-surface pl-2.5 pr-7 text-xs font-semibold text-ink-soft outline-none hover:border-line-strong focus-visible:ring-2 focus-visible:ring-brand-200">
        <option value="">{assigned ? "Unassigned" : "Assign task"}</option>
        {/* Someone who has since left the project, or a name saved before assigning existed. */}
        {!member && assigned && <option value="current" disabled>{name}</option>}
        {members.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
      </select>
      <Icon name="down" size={12} className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 opacity-70" />
    </span>
  </span>;
}
