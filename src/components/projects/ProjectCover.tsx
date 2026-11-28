import Image from "next/image";

import { cn } from "@/lib/utils";
import type { Project } from "@/data/projects";

const tints: Record<Project["coverTint"], { glow: string; second: string; ring: string }> = {
  violet: {
    glow: "rgba(117, 70, 232, 0.55)",
    second: "rgba(167, 139, 250, 0.28)",
    ring: "#7546E8",
  },
  indigo: {
    glow: "rgba(84, 98, 232, 0.45)",
    second: "rgba(96, 165, 250, 0.22)",
    ring: "#6D7BF0",
  },
  slate: {
    glow: "rgba(120, 138, 176, 0.4)",
    second: "rgba(167, 139, 250, 0.2)",
    ring: "#93A4C4",
  },
  green: {
    glow: "rgba(22, 163, 122, 0.38)",
    second: "rgba(117, 70, 232, 0.22)",
    ring: "#16A37A",
  },
};

interface ProjectCoverProps {
  project: Project;
  priority?: boolean;
  className?: string;
}

export function ProjectCover({ project, priority = false, className }: ProjectCoverProps) {
  const tint = tints[project.coverTint];

  return (
    <div
      className={cn(
        "relative aspect-[16/10] w-full overflow-hidden bg-ink",
        className,
      )}
    >
      {project.cover ? (
        <Image
          src={project.cover}
          alt={project.coverAlt}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 640px, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        <div
          role="img"
          aria-label={`${project.name} — abstract cover artwork placeholder, application screenshot not supplied`}
          className="absolute inset-0"
        >
          <div
            className="absolute inset-0"
            style={{
              background: `radial-gradient(120% 110% at 82% 8%, ${tint.glow} 0%, transparent 58%), radial-gradient(90% 90% at 12% 100%, ${tint.second} 0%, transparent 60%)`,
            }}
          />
          <div className="grid-texture absolute inset-0 opacity-70" aria-hidden="true" />
          <div
            aria-hidden="true"
            className="absolute -top-24 -right-16 h-64 w-64 rounded-full border"
            style={{ borderColor: `${tint.ring}44` }}
          />
          <div
            aria-hidden="true"
            className="absolute -top-10 -right-2 h-40 w-40 rounded-full border"
            style={{ borderColor: `${tint.ring}22` }}
          />
          <div
            aria-hidden="true"
            className="absolute right-4 bottom-2 font-mono text-[7rem] leading-none font-medium tracking-tighter text-white/[0.07] sm:text-[9rem]"
          >
            {project.monogram}
          </div>

          <div className="relative flex h-full flex-col justify-between p-5 sm:p-7">
            <div className="flex items-start justify-between gap-3">
              <span className="rounded-full border border-white/15 bg-ink/40 px-2.5 py-1 font-mono text-[9px] tracking-[0.14em] text-white/60 uppercase backdrop-blur">
                Case study {project.index}
              </span>
              <span className="rounded-full border border-white/15 bg-ink/40 px-2.5 py-1 font-mono text-[9px] tracking-[0.1em] text-white/50 uppercase backdrop-blur">
                Screenshot placeholder
              </span>
            </div>

            <div>
              <p className="font-mono text-[10px] tracking-[0.16em] text-white/45 uppercase">
                {project.category[0]}
              </p>
              <p className="mt-1.5 text-xl leading-tight font-medium tracking-[-0.02em] text-white sm:text-2xl">
                {project.name}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
