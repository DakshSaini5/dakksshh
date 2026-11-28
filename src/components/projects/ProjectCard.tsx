import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { ProjectCover } from "@/components/projects/ProjectCover";
import { GithubIcon } from "@/components/ui/BrandIcons";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

const statusStyles: Record<Project["status"], string> = {
  Live: "text-success",
  "Team project": "text-accent",
  Prototype: "text-accent",
  "In development": "text-muted",
};

const statusDots: Record<Project["status"], string> = {
  Live: "bg-success",
  "Team project": "bg-accent",
  Prototype: "bg-accent-soft",
  "In development": "bg-muted",
};

interface ProjectCardProps {
  project: Project;
  featured?: boolean;
  priority?: boolean;
}

export function ProjectCard({ project, featured = false, priority = false }: ProjectCardProps) {
  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-card-lg border border-line bg-card shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-foreground/15 hover:shadow-lift",
        featured && "lg:flex-row",
      )}
    >
      <Link
        href={`/projects/${project.slug}`}
        className={cn(
          "relative block overflow-hidden focus-visible:outline-offset-[-4px]",
          featured ? "lg:w-[52%]" : "",
        )}
        aria-label={`View the ${project.name} case study`}
      >
        <ProjectCover
          project={project}
          priority={priority}
          className={featured ? "h-full min-h-[240px] lg:aspect-auto" : ""}
        />
      </Link>

      <div
        className={cn(
          "flex flex-1 flex-col p-6 sm:p-7",
          featured ? "lg:justify-center lg:p-9" : "",
        )}
      >
        <div className="flex items-center justify-between gap-3">
          <span className="font-mono text-[11px] tracking-[0.16em] text-muted">
            {project.index} / {project.year}
          </span>
          <span
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full border border-line px-2.5 py-1 font-mono text-[10px] tracking-[0.06em] uppercase",
              statusStyles[project.status],
            )}
          >
            <span className={cn("h-1.5 w-1.5 rounded-full", statusDots[project.status])} />
            {project.status}
          </span>
        </div>

        <h3
          className={cn(
            "mt-4 leading-tight font-medium tracking-[-0.03em] text-foreground",
            featured ? "text-2xl sm:text-[2rem]" : "text-xl sm:text-2xl",
          )}
        >
          <Link href={`/projects/${project.slug}`} className="transition-colors hover:text-accent">
            {project.name}
          </Link>
        </h3>

        <p
          className={cn(
            "mt-3 text-[14px] leading-relaxed text-muted sm:text-[15px]",
            featured ? "max-w-lg" : "",
          )}
        >
          {project.description}
        </p>

        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies used">
          {project.tech.slice(0, featured ? 6 : 4).map((tech) => (
            <li key={tech} className="tag">
              {tech}
            </li>
          ))}
          {project.tech.length > (featured ? 6 : 4) ? (
            <li className="tag">+{project.tech.length - (featured ? 6 : 4)}</li>
          ) : null}
        </ul>

        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-7">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-accent"
          >
            View case study
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>

          {project.links.live ? (
            <a
              href={project.links.live}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground"
            >
              Live demo
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          ) : null}

          {project.links.github ? (
            <a
              href={project.links.github}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              Source
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
