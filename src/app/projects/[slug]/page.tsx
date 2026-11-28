import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";

import { ArchitectureDiagram } from "@/components/projects/ArchitectureDiagram";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { CaseGallery } from "@/components/projects/CaseGallery";
import { Reveal } from "@/components/ui/Reveal";
import { getNextProject, getProject, projectSlugs, projects } from "@/data/projects";
import { site } from "@/config/site";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return projectSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return { title: "Project not found" };
  }

  const title = `${project.name} — Case Study`;

  return {
    title,
    description: project.description,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      type: "article",
      title: `${project.name} — ${site.name}`,
      description: project.description,
      url: `/projects/${project.slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.name} — ${site.name}`,
      description: project.description,
    },
  };
}

const statusTone: Record<string, string> = {
  Live: "border-success/30 bg-success/10 text-success",
  "Team project": "border-accent/30 bg-accent/10 text-accent-soft",
  Prototype: "border-accent-soft/30 bg-accent-soft/10 text-accent-soft",
  "In development": "border-white/20 bg-white/5 text-white/60",
};

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  const nextProject = getNextProject(project.slug);
  const nextIndex = projects.findIndex((item) => item.slug === nextProject.slug);
  const meta = [
    { label: "Year", value: project.year },
    { label: "Timeline", value: project.timeline },
    { label: "Role", value: project.role },
    { label: "Status", value: project.statusDetail },
  ];

  return (
    <article>
      {/* Case-study hero */}
      <header className="relative isolate overflow-hidden bg-ink pt-28 pb-14 text-white sm:pt-32 lg:pt-36 lg:pb-16">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div
            className="absolute -top-40 right-0 h-[30rem] w-[30rem] rounded-full blur-3xl"
            style={{
              background:
                "radial-gradient(circle, rgba(117,70,232,0.28) 0%, transparent 70%)",
            }}
          />
          <div className="grid-texture absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_70%_10%,black_10%,transparent_70%)]" />
        </div>

        <div className="shell">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-[12px] text-white/50 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All projects
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className="font-mono text-[10px] tracking-[0.14em] text-accent-soft uppercase">
              Case study {project.index} / {String(projects.length).padStart(2, "0")}
            </span>
            <span className="h-1 w-1 rounded-full bg-white/20" aria-hidden="true" />
            <span className="font-mono text-[10px] tracking-[0.1em] text-white/40 uppercase">
              {project.category.join(" · ")}
            </span>
          </div>

          <h1 className="mt-4 max-w-3xl text-[2.4rem] leading-[1.02] font-medium tracking-[-0.045em] sm:text-[3.4rem] lg:text-[4rem]">
            {project.name}
          </h1>
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-white/60 sm:text-base">
            {project.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {project.links.live ? (
              <a
                href={project.links.live}
                target="_blank"
                rel="noreferrer noopener"
                className="btn btn-primary"
              >
                Visit live site
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : null}
            {project.links.github ? (
              <a
                href={project.links.github}
                target="_blank"
                rel="noreferrer noopener"
                className="btn btn-glass"
              >
                <GithubIcon className="h-4 w-4" />
                View source
              </a>
            ) : null}
            <span
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 font-mono text-[10px] tracking-[0.08em] uppercase ${
                statusTone[project.status] ?? statusTone["In development"]
              }`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
              {project.status}
            </span>
          </div>

          <dl className="mt-12 grid gap-x-8 gap-y-6 border-t border-white/10 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {meta.map((item) => (
              <div key={item.label}>
                <dt className="font-mono text-[9px] tracking-[0.14em] text-white/35 uppercase">
                  {item.label}
                </dt>
                <dd className="mt-2 text-[13px] leading-snug text-white/80">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      {/* Body */}
      <div className="bg-paper">
        <div className="shell py-14 lg:py-20">
          <div className="grid gap-12 lg:grid-cols-[210px_minmax(0,1fr)] lg:gap-16">
            {/* Sidebar */}
            <aside className="hidden lg:block">
              <div className="sticky top-24">
                <p className="font-mono text-[9px] tracking-[0.14em] text-muted uppercase">
                  On this page
                </p>
                <nav aria-label="Case study sections" className="mt-4">
                  <ul className="space-y-2.5 border-l border-line">
                    {[
                      ["Overview", "overview"],
                      ["Problem & approach", "approach"],
                      ["Core features", "features"],
                      ["My contribution", "contribution"],
                      ["Architecture", "architecture"],
                      ["Engineering challenges", "challenges"],
                      ["Visuals", "visuals"],
                      ["Outcomes & learnings", "outcomes"],
                    ].map(([label, id]) => (
                      <li key={id}>
                        <a
                          href={`#${id}`}
                          className="-ml-px block border-l border-transparent pl-4 text-[12px] text-muted transition-colors hover:border-accent hover:text-foreground"
                        >
                          {label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>

                <div className="mt-8 rounded-card border border-line bg-card p-4">
                  <p className="font-mono text-[9px] tracking-[0.14em] text-muted uppercase">
                    Stack
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {project.tech.slice(0, 6).map((tech) => (
                      <li key={tech} className="tag">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </aside>

            {/* Main column */}
            <div className="min-w-0 space-y-12">
              <Reveal>
                <section id="overview" className="scroll-mt-28">
                  <p className="eyebrow text-accent">Overview</p>
                  <h2 className="mt-3 text-[1.6rem] leading-tight font-medium tracking-[-0.025em] text-foreground sm:text-[1.9rem]">
                    What this project is
                  </h2>
                  <p className="mt-4 text-[15px] leading-[1.75] text-muted">
                    {project.overview}
                  </p>
                  <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Full technology stack">
                    {project.tech.map((tech) => (
                      <li key={tech} className="tag">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </section>
              </Reveal>

              <section id="approach" className="scroll-mt-28 border-t border-line pt-10">
                <p className="eyebrow text-accent">Problem &amp; approach</p>
                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  <div className="rounded-card border border-line bg-card p-6">
                    <p className="font-mono text-[10px] tracking-[0.12em] text-muted uppercase">
                      The problem
                    </p>
                    <p className="mt-3 text-[14px] leading-relaxed text-foreground/80">
                      {project.problem}
                    </p>
                  </div>
                  <div className="rounded-card border border-accent/25 bg-card p-6">
                    <p className="font-mono text-[10px] tracking-[0.12em] text-accent uppercase">
                      The approach
                    </p>
                    <p className="mt-3 text-[14px] leading-relaxed text-foreground/80">
                      {project.solution}
                    </p>
                  </div>
                </div>
              </section>

              <section id="features" className="scroll-mt-28 border-t border-line pt-10">
                <p className="eyebrow text-accent">Core features</p>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {project.features.map((feature) => (
                    <div
                      key={feature.title}
                      className="rounded-card border border-line bg-card p-5"
                    >
                      <h3 className="text-[15px] font-medium tracking-[-0.01em] text-foreground">
                        {feature.title}
                      </h3>
                      <p className="mt-2 text-[13px] leading-relaxed text-muted">
                        {feature.description}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              <section id="contribution" className="scroll-mt-28 border-t border-line pt-10">
                <p className="eyebrow text-accent">My contribution</p>
                <h2 className="mt-3 text-[1.6rem] leading-tight font-medium tracking-[-0.025em] text-foreground sm:text-[1.9rem]">
                  What I specifically built
                </h2>
                <ul className="mt-6 space-y-3">
                  {project.contribution.map((item) => (
                    <li key={item} className="flex gap-3 text-[14px] leading-relaxed text-foreground/80">
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-success/30 bg-success/10 text-success">
                        <Check className="h-3 w-3" aria-hidden="true" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </section>

              <section id="architecture" className="scroll-mt-28 border-t border-line pt-10">
                <p className="eyebrow text-accent">Technical architecture</p>
                <h2 className="mt-3 text-[1.6rem] leading-tight font-medium tracking-[-0.025em] text-foreground sm:text-[1.9rem]">
                  How the pieces fit
                </h2>
                <p className="mt-3 max-w-2xl text-[14px] leading-relaxed text-muted">
                  Only the layers this project actually uses. Requests move left to right;
                  external services are called from the server, never from the browser.
                </p>
                <div className="mt-6">
                  <ArchitectureDiagram
                    layers={project.architecture}
                    caption={`${project.name} — ${project.architecture.map((layer) => layer.label).join(" → ")}`}
                  />
                </div>

                {project.dataAndApi ? (
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {project.dataAndApi.map((item) => (
                      <div
                        key={item.title}
                        className="rounded-card border border-line bg-card p-5"
                      >
                        <h3 className="font-mono text-[10px] tracking-[0.1em] text-foreground uppercase">
                          {item.title}
                        </h3>
                        <p className="mt-2.5 text-[13px] leading-relaxed text-muted">
                          {item.description}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : null}
              </section>

              <section id="challenges" className="scroll-mt-28 border-t border-line pt-10">
                <p className="eyebrow text-accent">Engineering challenges</p>
                <h2 className="mt-3 text-[1.6rem] leading-tight font-medium tracking-[-0.025em] text-foreground sm:text-[1.9rem]">
                  Problems worth solving twice
                </h2>
                <div className="mt-6 space-y-3">
                  {project.challenges.map((challenge, index) => (
                    <div
                      key={challenge.title}
                      className="rounded-card border border-line bg-card p-6"
                    >
                      <div className="flex items-baseline gap-3">
                        <span className="font-mono text-[10px] text-muted">
                          0{index + 1}
                        </span>
                        <h3 className="text-[15px] font-medium text-foreground">
                          {challenge.title}
                        </h3>
                      </div>
                      <div className="mt-4 grid gap-4 sm:grid-cols-2">
                        <div>
                          <p className="font-mono text-[9px] tracking-[0.12em] text-muted uppercase">
                            Constraint
                          </p>
                          <p className="mt-1.5 text-[13px] leading-relaxed text-foreground/75">
                            {challenge.problem}
                          </p>
                        </div>
                        <div className="sm:border-l sm:border-line sm:pl-4">
                          <p className="font-mono text-[9px] tracking-[0.12em] text-success uppercase">
                            Decision
                          </p>
                          <p className="mt-1.5 text-[13px] leading-relaxed text-foreground/75">
                            {challenge.solution}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section id="visuals" className="scroll-mt-28 border-t border-line pt-10">
                <p className="eyebrow text-accent">Screenshots &amp; demos</p>
                <h2 className="mt-3 text-[1.6rem] leading-tight font-medium tracking-[-0.025em] text-foreground sm:text-[1.9rem]">
                  Visual walkthrough
                </h2>
                <div className="mt-6">
                  <CaseGallery project={project} />
                </div>
              </section>

              <section id="outcomes" className="scroll-mt-28 border-t border-line pt-10">
                <p className="eyebrow text-accent">Results &amp; learnings</p>
                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  <div className="rounded-card border border-line bg-card p-6">
                    <p className="font-mono text-[10px] tracking-[0.12em] text-muted uppercase">
                      Outcome
                    </p>
                    <ul className="mt-4 space-y-3">
                      {project.results.map((result) => (
                        <li
                          key={result}
                          className="flex gap-2.5 text-[13px] leading-relaxed text-foreground/80"
                        >
                          <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-success" aria-hidden="true" />
                          {result}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-card border border-line bg-card p-6">
                    <p className="font-mono text-[10px] tracking-[0.12em] text-muted uppercase">
                      What I took away
                    </p>
                    <ul className="mt-4 space-y-3">
                      {project.learnings.map((learning) => (
                        <li
                          key={learning}
                          className="flex gap-2.5 text-[13px] leading-relaxed text-foreground/80"
                        >
                          <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                          {learning}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-4 rounded-card border border-line bg-card p-6">
                  <p className="font-mono text-[10px] tracking-[0.12em] text-muted uppercase">
                    Project links
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-3">
                    {project.links.live ? (
                      <a
                        href={project.links.live}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-1.5 text-[13px] font-medium text-foreground transition-colors hover:text-accent"
                      >
                        Live demo
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : null}
                    {project.links.github ? (
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-1.5 text-[13px] font-medium text-foreground transition-colors hover:text-accent"
                      >
                        <GithubIcon className="h-3.5 w-3.5" />
                        GitHub repository
                      </a>
                    ) : null}
                    {!project.links.live && !project.links.github ? (
                      <p className="text-[13px] leading-relaxed text-muted">
                        This project is not publicly linked
                        {project.status === "Live" ? "" : " — it is client, team or prototype work"}.{" "}
                        <a
                          href={site.socials.email}
                          className="font-medium text-foreground underline decoration-line underline-offset-4 transition-colors hover:text-accent"
                        >
                          Email me
                        </a>{" "}
                        for a walkthrough.
                      </p>
                    ) : null}
                  </div>
                </div>
              </section>

              {/* Next project */}
              <Link
                href={`/projects/${nextProject.slug}`}
                className="group mt-4 block overflow-hidden rounded-card-lg border border-white/10 bg-ink p-6 text-white transition-colors hover:border-accent/40 sm:p-8"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-[10px] tracking-[0.14em] text-white/40 uppercase">
                    Next project · {String(nextIndex + 1).padStart(2, "0")}
                  </span>
                  <ArrowRight className="h-4 w-4 text-white/40 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-white" aria-hidden="true" />
                </div>
                <p className="mt-4 text-2xl font-medium tracking-[-0.02em] sm:text-3xl">
                  {nextProject.name}
                </p>
                <p className="mt-2 max-w-xl text-[13px] leading-relaxed text-white/50">
                  {nextProject.description}
                </p>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
