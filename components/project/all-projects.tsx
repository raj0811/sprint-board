import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import type { ProjectSummary } from "@/lib/board-data";
import { DEVELOPER } from "@/lib/developer";

/** The home page: totals across every project, then one card per project. */
export function AllProjects({ projects, onAddProject }: { projects: ProjectSummary[]; onAddProject: () => void }) {
  const sum = (pick: (project: ProjectSummary) => number) => projects.reduce((total, project) => total + pick(project), 0);

  return <>
    <div className="flex flex-wrap items-center justify-between gap-3">
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Project overview</h1>
      <button onClick={onAddProject} className="flex h-11 items-center gap-2 rounded-xl bg-brand-500 px-5 text-sm font-semibold text-white shadow-sm shadow-brand-500/30 hover:bg-brand-600"><Icon name="plus" size={18} />New project</button>
    </div>

    <dl className="mt-6 grid gap-3 sm:grid-cols-3 sm:gap-4">
      <Stat label="Projects" value={String(projects.length)} icon="grid" highlight />
      <Stat label="Completed sprints" value={`${sum((p) => p.sprintsDone)} / ${sum((p) => p.sprintsTotal)}`} icon="clock" />
      <Stat label="Completed features" value={`${sum((p) => p.featuresDone)} / ${sum((p) => p.featuresTotal)}`} icon="check" />
    </dl>

    <h2 className="mt-10 text-xl font-semibold tracking-tight">All projects</h2>
    <ul className="mt-4 grid gap-4 md:grid-cols-2">
      {projects.map((project) => <li key={project.id} className="min-w-0">
        <Link href={`/?project=${project.id}`} className="flex h-full flex-col rounded-2xl border border-line bg-surface p-5 shadow-sm transition-colors hover:border-brand-200">
          <div className="flex items-center gap-3">
            {project.logo
              // eslint-disable-next-line @next/next/no-img-element -- imgbb thumbnail
              ? <img src={project.logo.thumbUrl} alt="" className="size-7 shrink-0 rounded-lg object-cover" />
              : <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-brand-100 text-xs font-bold text-brand-700">{project.name.charAt(0).toUpperCase()}</span>}
            <h3 className="min-w-0 flex-1 truncate text-lg font-semibold">{project.name}</h3>
            <Icon name="arrow" size={16} className="shrink-0 text-muted" />
          </div>
          <p className="mb-4 mt-3 line-clamp-2 break-words text-sm text-muted">{project.description}</p>
          <dl className="mt-auto grid gap-1.5 text-sm">
            <Row label="Sprints completed" value={`${project.sprintsDone} / ${project.sprintsTotal}`} />
            <Row label="Features completed" value={`${project.featuresDone} / ${project.featuresTotal}`} />
          </dl>
          {project.featuresTotal > 0 && <div aria-hidden="true" className="mt-3 h-1.5 overflow-hidden rounded-full bg-sunken">
            <div className="h-full bg-success" style={{ width: `${(project.featuresDone / project.featuresTotal) * 100}%` }} />
          </div>}
        </Link>
      </li>)}
    </ul>

    <Link href="/developer" className="mt-10 flex items-center gap-4 rounded-2xl border border-line bg-surface p-4 shadow-sm transition-colors hover:border-brand-200">
      {/* eslint-disable-next-line @next/next/no-img-element -- externally hosted avatar */}
      <img src={DEVELOPER.photo} alt="" className="size-12 shrink-0 rounded-full object-cover" />
      <span className="min-w-0 flex-1">
        <span className="block font-semibold">About developer</span>
        <span className="block truncate text-sm text-muted">{DEVELOPER.name} · contact and contribute</span>
      </span>
      <Icon name="arrow" size={16} className="shrink-0 text-muted" />
    </Link>
  </>;
}

function Stat({ label, value, icon, highlight = false }: { label: string; value: string; icon: string; highlight?: boolean }) {
  return <div className={`rounded-2xl border p-5 shadow-sm ${highlight ? "border-transparent bg-linear-to-br from-[#4c2a7a] to-[#7a45ad] text-white" : "border-line bg-surface"}`}>
    <dt className={`flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider ${highlight ? "text-white/80" : "text-muted"}`}>{label}<Icon name={icon} size={18} /></dt>
    <dd className="mt-4 text-3xl font-bold tabular-nums sm:mb-3">{value}</dd>
  </div>;
}

function Row({ label, value }: { label: string; value: string }) {
  return <div className="flex justify-between gap-3"><dt>{label}</dt><dd className="font-semibold tabular-nums">{value}</dd></div>;
}
