import { Icon } from "@/components/ui/icon";
import { TASK_STATUSES, type TaskStatus } from "@/lib/status";

export const statusStyles: Record<TaskStatus, string> = {
  "To do": "bg-sunken text-ink-soft", "In progress": "bg-brand-50 text-brand-700", Done: "bg-success-soft text-success-ink",
  Blocked: "bg-danger-soft text-danger-ink", Hold: "bg-warning-soft text-warning-ink",
  Review: "bg-[#5fb6e0]/20 text-ink", QA: "bg-[#e07fb4]/20 text-ink",
};

export function StatusSelect({ value, onChange, label, size = "md", disabled = false }: { value: TaskStatus; onChange: (status: TaskStatus) => void; label: string; size?: "sm" | "md"; disabled?: boolean }) {
  return <span className="relative inline-flex shrink-0">
    <select aria-label={label} value={value} disabled={disabled} title={disabled ? "You don't have permission to change this" : undefined} onChange={(event) => onChange(event.target.value as TaskStatus)} className={`appearance-none disabled:opacity-60 rounded-lg border-0 pl-2.5 font-semibold outline-none focus-visible:ring-2 focus-visible:ring-brand-200 ${size === "sm" ? "h-7 pr-6 text-[11px]" : "h-8 pr-7 text-xs"} ${statusStyles[value]}`}>
      {TASK_STATUSES.map((status) => <option key={status}>{status}</option>)}
    </select>
    <Icon name="down" size={size === "sm" ? 12 : 13} className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 opacity-70" />
  </span>;
}
