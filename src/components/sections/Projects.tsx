import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { ProjectCard } from "@/components/projects/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/data/projects";

export function Projects() {
  const [flagship, ...rest] = projects;

  return (
    <section id="projects" className="section bg-paper">
      <div className="shell">
        <Reveal>
          <SectionHeading
            eyebrow="Selected work"
            title={
              <>
                Projects built for
                <br className="hidden sm:block" /> real use.
              </>
            }
            description="Client work, an enterprise school ERP, an AI document pipeline and a cross-platform agri-tech app — four builds with different constraints and the same standard of care."
            action={
              <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] text-muted uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                04 projects
              </span>
            }
          />
        </Reveal>

        <div className="mt-12 flex flex-col gap-6 lg:mt-16">
          <Reveal>
            <ProjectCard project={flagship} featured priority />
          </Reveal>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {rest.map((project, index) => (
              <Reveal key={project.slug} delay={index * 0.08} className="h-full">
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal className="mt-10 flex items-center justify-between gap-4 border-t border-line pt-6">
          <p className="max-w-md text-[13px] leading-relaxed text-muted">
            Each case study covers the problem, the architecture and the decisions behind
            it — including what is still unfinished.
          </p>
          <Link
            href="/projects/pulse-healthcare"
            className="inline-flex shrink-0 items-center gap-1.5 text-[13px] font-medium text-foreground transition-colors hover:text-accent"
          >
            Start with Pulse
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
