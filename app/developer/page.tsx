/* eslint-disable @next/next/no-img-element -- decorative, externally hosted images. */
import type { ReactNode } from "react";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import { Reveal } from "@/components/developer/reveal";
import { DEVELOPER } from "@/lib/developer";
import { SITE_NAME } from "@/lib/site";

const title = `${DEVELOPER.name} (meetraj.online) — SDE and creator of ${SITE_NAME}`;
const description = `About ${DEVELOPER.name}, a software development engineer (SDE) and the creator of ${SITE_NAME} and Sprint Pilot AI Pro. Portfolio at meetraj.online, plus GitHub, LinkedIn and contact details.`;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  keywords: [DEVELOPER.name, `${DEVELOPER.name} SDE`, `${DEVELOPER.name} developer`, `${DEVELOPER.name} portfolio`, "meetraj", "meetraj.online", "raj0811", "Sprint Pilot", SITE_NAME, "Sprint Pilot AI Pro"],
  authors: [{ name: DEVELOPER.name, url: DEVELOPER.portfolio }],
  creator: DEVELOPER.name,
  alternates: { canonical: "/developer" },
  openGraph: { type: "profile", firstName: "Raj", lastName: "Barmaiya", url: "/developer", siteName: SITE_NAME, title, description, images: [{ url: DEVELOPER.photo, alt: DEVELOPER.name }] },
  twitter: { card: "summary", title, description, images: [DEVELOPER.photo] },
};

const inter = Inter({ subsets: ["latin"] });

const PORTFOLIO = "https://meetraj.online";
const LINKEDIN = "https://www.linkedin.com/in/raj-barmaiya-40885221b/";
const GITHUB = "https://github.com/raj0811";
const EMAIL = "mailto:rpbarmaiya@gmail.com";
const INSTAGRAM = "https://www.instagram.com/raj.082000/";
const WHATSAPP = "https://wa.me/917000061754";
const PRO_REPOSITORY = "https://github.com/raj0811/Sprint-pilot.git";

const unsplash = (id: string, width: number) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=70`;

function Line({ children, className = "size-5", width = 2 }: { children: ReactNode; className?: string; width?: number }) {
  return <svg aria-hidden="true" className={className} fill="none" stroke="currentColor" strokeWidth={width} viewBox="0 0 24 24">{children}</svg>;
}
function Solid({ d, className = "size-5" }: { d: string; className?: string }) {
  return <svg aria-hidden="true" className={className} fill="currentColor" viewBox="0 0 24 24"><path d={d} /></svg>;
}

const globe = <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></>;
const mail = <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>;
const camera = <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></>;
const linkedinPath = "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z";
// A speech bubble with a handset.
const whatsapp = <><path strokeLinejoin="round" d="M3 21l1.6-4.8A9 9 0 1 1 8 19.5L3 21Z" /><path strokeLinecap="round" strokeLinejoin="round" d="M9 8.5c-.5 3 3.5 7 6.5 6.500l.8-1.600-2.300-1.100-.9 1c-1.200-.5-2.200-1.500-2.700-2.700l1-.9L10.500 7.500 9 8.500Z" /></>;
const githubPath = "M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 0-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6 0-3.2 0 0 1-.3 3.4 1.2a11.5 11.5 0 0 1 6 0C17.3 4.6 18.3 5 18.3 5c.7 1.6.2 2.9.1 3.2.8.8 1.3 1.9 1.3 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3";

const socials = [
  { label: "Portfolio", text: "meetraj.online", href: PORTFOLIO, tone: "bg-violet-500/15 text-violet-300", icon: <Line>{globe}</Line>, hover: "hover:text-white" },
  { label: "LinkedIn", text: "raj-barmaiya", href: LINKEDIN, tone: "bg-sky-500/15 text-sky-400", icon: <Solid d={linkedinPath} />, hover: "hover:text-sky-400" },
  { label: "GitHub", text: "raj0811", href: GITHUB, tone: "bg-white/10 text-white", icon: <Solid d={githubPath} />, hover: "hover:text-white" },
  { label: "Email", text: "rpbarmaiya@gmail.com", href: EMAIL, tone: "bg-rose-500/15 text-rose-400", icon: <Line>{mail}</Line>, hover: "hover:text-rose-400" },
  { label: "WhatsApp", text: "+91 70000 61754", href: WHATSAPP, tone: "bg-emerald-500/15 text-emerald-400", icon: <Line>{whatsapp}</Line>, hover: "hover:text-emerald-400" },
  { label: "Instagram", text: "raj.082000", href: INSTAGRAM, tone: "bg-linear-to-br from-amber-400/20 via-pink-500/20 to-purple-600/20 text-pink-400", icon: <Line>{camera}</Line>, hover: "hover:text-pink-400" },
];

const features = [
  { title: "Projects", text: "Organise work into projects with their own backlog, members and settings.", tone: "bg-violet-500/15 text-violet-300", icon: <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /> },
  { title: "Sprints", text: "Create time-boxed sprints, set goals and move unfinished work forward.", tone: "bg-cyan-500/15 text-cyan-300", icon: <path d="M21 12a9 9 0 1 1-3-6.7M21 4v5h-5" /> },
  { title: "Tasks", text: "Break stories into tasks with priority, status, assignee and due date.", tone: "bg-emerald-500/15 text-emerald-300", icon: <path d="M9 11l3 3 8-8M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9" /> },
  { title: "Teams", text: "Invite teammates, assign roles and see who's working on what.", tone: "bg-amber-500/15 text-amber-300", icon: <path d="M17 20h5v-2a3 3 0 0 0-5.4-1.8M17 20H7m10 0v-2c0-.7-.1-1.3-.4-1.8M7 20H2v-2a3 3 0 0 1 5.4-1.8M7 20v-2c0-.7.1-1.3.4-1.8m0 0a5 5 0 0 1 9.2 0M15 7a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" /> },
  { title: "Kanban board", text: "Drag tasks across To do, In progress and Done to keep the flow visible.", tone: "bg-pink-500/15 text-pink-300", icon: <><rect x="3" y="3" width="5" height="18" rx="1" /><rect x="10" y="3" width="5" height="12" rx="1" /><rect x="17" y="3" width="4" height="8" rx="1" /></> },
  { title: "Insights", text: "Follow sprint progress and workload so you can plan the next one better.", tone: "bg-sky-500/15 text-sky-300", icon: <path d="M3 3v18h18M7 15l4-4 3 3 5-6" /> },
];

const stack = [
  { name: "Next.js", href: "https://nextjs.org", logo: "nextdotjs/ffffff" },
  { name: "React", href: "https://react.dev", logo: "react/61DAFB" },
  { name: "Tailwind", href: "https://tailwindcss.com", logo: "tailwindcss/06B6D4" },
  { name: "MongoDB", href: "https://www.mongodb.com", logo: "mongodb/47A248" },
  { name: "Node.js", href: "https://nodejs.org", logo: "nodedotjs/5FA04E" },
  { name: "Vercel", href: "https://vercel.com", logo: "vercel/ffffff" },
];

const gallery = [
  { id: "photo-1522071820081-009f0129c71c", alt: "Team collaborating at a table", caption: "Plan together" },
  { id: "photo-1531403009284-440f080d1e12", alt: "Planning wall with sticky notes", caption: "Prioritise the backlog" },
  { id: "photo-1552664730-d307ca884978", alt: "Team reviewing work on a board", caption: "Review and improve" },
];

// This page keeps its own dark palette in both app themes.
const card = "rounded-3xl border border-[#24243a] bg-[#14141f]";
const lift = "border border-[#24243a] transition hover:-translate-y-[3px] hover:border-[#8b5cf6]/50";
const eyebrow = "text-xs font-semibold uppercase tracking-widest";
const external = { target: "_blank", rel: "noopener noreferrer" };

// Tells search engines who this page is about, and which profiles are the same person.
const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: DEVELOPER.name,
  jobTitle: "SDE",
  image: DEVELOPER.photo,
  url: PORTFOLIO,
  alternateName: ["meetraj", "raj0811"],
  sameAs: [PORTFOLIO, LINKEDIN, GITHUB, INSTAGRAM],
};

export default function DeveloperPage() {
  return <div className={`dark min-h-screen overflow-x-hidden bg-[#0b0b12] text-slate-300 ${inter.className}`}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 bg-[radial-gradient(600px_circle_at_50%_0%,rgba(139,92,246,.18),transparent_60%)]" />

    <main className="relative mx-auto max-w-5xl space-y-8 px-5 pb-10 pt-4">
      <Link href="/" className="inline-flex h-10 items-center gap-2 rounded-lg px-2 text-sm font-medium text-slate-400 hover:text-white"><Line className="size-4"><path d="M19 12H5m6-6-6 6 6 6" /></Line>Overview</Link>

      {/* Profile hero */}
      <Reveal>
        <section className={`${card} overflow-hidden`}>
          <div className="relative h-44 sm:h-56">
            <img src={unsplash("photo-1498050108023-c5249f4df085", 1600)} alt="Laptop with code on screen" className="size-full object-cover" />
            <div className="absolute inset-0 bg-linear-to-t from-[#14141f] via-[#14141f]/40 to-transparent" />
            <span className="absolute right-4 top-4 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-black/50 px-3 py-1 text-xs font-medium text-emerald-300 backdrop-blur">
              <span className="size-2 animate-pulse rounded-full bg-emerald-400" />Open to collaborate
            </span>
          </div>

          <div className="relative -mt-16 px-6 pb-10 sm:px-10">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end">
              <div className="size-32 shrink-0 rounded-full bg-[conic-gradient(from_180deg,#8b5cf6,#22d3ee,#8b5cf6)] p-[3px] shadow-2xl shadow-violet-900/40">
                <img src={DEVELOPER.photo} alt={DEVELOPER.name} className="size-full rounded-full border-4 border-[#14141f] bg-[#14141f] object-cover" />
              </div>
              <div className="flex-1">
                <h1 className="m-0 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">{DEVELOPER.name}</h1>
                <p className="mb-0 mt-1 flex items-center gap-2 text-slate-400">
                  <Line className="size-4 shrink-0 text-[#8b5cf6]"><path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5" /></Line>
                  <span>SDE · Creator of <span className="font-medium text-white">Sprint Board</span></span>
                </p>
              </div>
              <a href={PORTFOLIO} {...external} className="inline-flex items-center justify-center gap-2 rounded-xl bg-linear-to-r from-[#8b5cf6] to-[#22d3ee] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-900/40 transition hover:opacity-90">
                View portfolio<Line className="size-4" width={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M7 17 17 7M8 7h9v9" /></Line>
              </a>
            </div>

            <p className="mt-6 max-w-3xl leading-relaxed">
              Hi, I&apos;m Raj 👋 I build fast, clean web apps with modern JavaScript tooling. Sprint Board started as a way
              to make sprint planning less painful for small teams: one place for projects, sprints, tasks and people.
              To know more about my work, visit my portfolio at{" "}
              <a href={PORTFOLIO} target="_blank" rel="me noopener" className="font-medium text-white underline underline-offset-2">meetraj.online</a> or reach out on any of the links below.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              {socials.map((social) => <a key={social.label} href={social.href} {...external} title={social.label} className={`${lift} flex items-center gap-3 rounded-xl bg-[#0b0b12]/60 px-4 py-3`}>
                <span className={`grid size-9 place-items-center rounded-lg ${social.tone}`}>{social.icon}</span>
                <span className="text-sm"><span className="block text-xs text-slate-500">{social.label}</span><span className="font-medium text-white">{social.text}</span></span>
              </a>)}
            </div>
          </div>
        </section>
      </Reveal>

      {/* The fuller edition of the app */}
      <Reveal>
        <section className="rounded-3xl border border-violet-500/30 bg-linear-to-br from-violet-600/20 via-[#14141f] to-cyan-500/10 p-6 sm:p-10">
          <span className={`${eyebrow} text-[#22d3ee]`}>Upgrade</span>
          <h2 className="mb-0 mt-2 text-2xl font-bold text-white sm:text-3xl">Sprint Pilot AI Pro</h2>
          <p className="mb-0 mt-3 max-w-2xl leading-relaxed">
            The better version of Sprint Pilot, with a dedicated backend and AI features. It sends Slack notifications and connects with Google Drive and Calendar. You can deploy it yourself and use it.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {["Dedicated backend", "AI features", "Slack notifications", "Google Drive", "Google Calendar", "Deploy it yourself"].map((item) => <span key={item} className="rounded-full border border-[#24243a] bg-[#0b0b12]/60 px-3 py-1 text-xs font-medium text-slate-300">{item}</span>)}
          </div>
          <a href={PRO_REPOSITORY} {...external} className="mt-6 inline-flex items-center gap-2 rounded-xl bg-linear-to-r from-[#8b5cf6] to-[#22d3ee] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-900/40 transition hover:opacity-90">
            <Solid d={githubPath} className="size-4" />Get it on GitHub
          </a>
        </section>
      </Reveal>

      {/* About the app */}
      <Reveal>
        <section className={`${card} p-6 sm:p-10`}>
          <div className="grid items-center gap-8 md:grid-cols-2">
            <div>
              <span className={`${eyebrow} text-[#8b5cf6]`}>About the app</span>
              <h2 className="mb-0 mt-2 text-2xl font-bold text-white sm:text-3xl">Plan sprints without the chaos.</h2>
              <p className="mt-4 leading-relaxed">
                Sprint Board is a sprint planning app for projects, sprints, tasks and teams, built with{" "}
                <span className="text-white">Next.js</span>, <span className="text-white">Tailwind CSS</span> and{" "}
                <span className="text-white">MongoDB</span>. It keeps your backlog, active sprint and team workload in one
                board so everyone knows what&apos;s next.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={DEVELOPER.repository} {...external} className="inline-flex items-center gap-2 rounded-xl border border-[#24243a] bg-[#0b0b12] px-4 py-2.5 text-sm font-medium text-white transition hover:border-[#8b5cf6]">
                  <Solid d={githubPath} className="size-4" />Open source on GitHub
                </a>
                <span className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-sm font-medium text-emerald-300">
                  <Line className="size-4" width={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="m5 13 4 4L19 7" /></Line>Free &amp; open source
                </span>
              </div>
            </div>
            <div className="relative">
              <img src={unsplash("photo-1611224923853-80b023f02d71", 1000)} alt="Sticky notes on a planning board" loading="lazy" className="h-64 w-full rounded-2xl border border-[#24243a] object-cover" />
              <div className="absolute -bottom-4 -left-4 hidden items-center gap-3 rounded-xl border border-[#24243a] bg-[#0b0b12]/90 px-4 py-3 shadow-xl backdrop-blur sm:flex">
                <span className="grid size-9 place-items-center rounded-lg bg-violet-500/20 text-violet-300"><Line><path d="M3 13h4v8H3zM10 8h4v13h-4zM17 3h4v18h-4z" /></Line></span>
                <div className="text-xs"><div className="font-semibold text-white">Sprint progress</div><div className="text-slate-500">Track velocity at a glance</div></div>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* Features */}
      <section>
        <Reveal className="mb-6 text-center">
          <span className={`${eyebrow} text-[#22d3ee]`}>Features</span>
          <h2 className="mb-0 mt-2 text-2xl font-bold text-white">Everything a sprint needs</h2>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => <Reveal key={feature.title} delay={(index % 3) * 120}>
            <div className={`${lift} h-full rounded-2xl bg-[#14141f] p-6`}>
              <div className={`mb-4 grid size-11 place-items-center rounded-xl ${feature.tone}`}><Line className="size-6">{feature.icon}</Line></div>
              <h3 className="m-0 font-semibold text-white">{feature.title}</h3>
              <p className="mb-0 mt-1.5 text-sm text-slate-400">{feature.text}</p>
            </div>
          </Reveal>)}
        </div>
      </section>

      {/* Tech stack */}
      <Reveal>
        <section className={`${card} p-6 sm:p-10`}>
          <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <span className={`${eyebrow} text-[#8b5cf6]`}>Built with</span>
              <h2 className="mb-0 mt-2 text-2xl font-bold text-white">Tech stack</h2>
            </div>
            <p className="m-0 text-sm text-slate-500">Click any tool to open its docs.</p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6">
            {stack.map((tool, index) => <Reveal key={tool.name} delay={index * 80}>
              <a href={tool.href} {...external} className={`${lift} flex flex-col items-center gap-2 rounded-xl bg-[#0b0b12]/60 p-4`}>
                <img src={`https://cdn.simpleicons.org/${tool.logo}`} alt="" className="size-8" /><span className="text-sm text-white">{tool.name}</span>
              </a>
            </Reveal>)}
          </div>
        </section>
      </Reveal>

      {/* Gallery */}
      <section>
        <Reveal className="mb-6 text-center">
          <span className={`${eyebrow} text-[#22d3ee]`}>Why it exists</span>
          <h2 className="mb-0 mt-2 text-2xl font-bold text-white">Made for teams that ship</h2>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-3">
          {gallery.map((photo, index) => <Reveal key={photo.id} delay={index * 150}>
            <figure className="group relative m-0 overflow-hidden rounded-2xl border border-[#24243a]">
              <img src={unsplash(photo.id, 800)} alt={photo.alt} loading="lazy" className="h-56 w-full object-cover transition duration-500 group-hover:scale-105" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/90 p-4 text-sm font-medium text-white">{photo.caption}</figcaption>
            </figure>
          </Reveal>)}
        </div>
      </section>

      {/* Call to action */}
      <Reveal>
        <section className="relative overflow-hidden rounded-3xl border border-violet-500/30 bg-linear-to-br from-violet-600/20 via-[#14141f] to-cyan-500/10 p-8 text-center sm:p-12">
          <h2 className="m-0 text-2xl font-bold text-white sm:text-3xl">Have feedback or an idea?</h2>
          <p className="mx-auto mt-3 max-w-xl">Found a bug, want a feature, or just want to say hi? I&apos;d love to hear from you.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a href={EMAIL} className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-[#0b0b12] transition hover:bg-slate-200"><Line className="size-4">{mail}</Line>Send an email</a>
            <a href={DEVELOPER.repository} {...external} className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10">
              <Solid d="M12 2 9.2 8.6 2 9.2l5.5 4.7L5.8 21 12 17.3 18.2 21l-1.7-7.1L22 9.2l-7.2-.6z" className="size-4" />Star on GitHub
            </a>
          </div>
          <div className="mt-8 flex justify-center gap-4">
            {socials.map((social) => <a key={social.label} href={social.href} {...external} aria-label={social.label} className={`text-slate-400 transition ${social.hover}`}>{social.icon}</a>)}
          </div>
        </section>
      </Reveal>

      <footer className="pb-4 text-center text-xs text-slate-600">
        Sprint Board · Built by {DEVELOPER.name} · Photos from <a href="https://unsplash.com" {...external} className="underline hover:text-slate-400">Unsplash</a>
      </footer>
    </main>
  </div>;
}
