import Image from "next/image";
import { ImageOff } from "lucide-react";

import type { Project } from "@/data/projects";

export function CaseGallery({ project }: { project: Project }) {
  if (project.screenshots.length === 0) {
    return (
      <div className="rounded-card-lg border border-dashed border-line bg-card p-6 sm:p-8">
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-paper text-muted">
          <ImageOff className="h-4 w-4" aria-hidden="true" />
        </span>
        <p className="mt-4 text-[14px] leading-relaxed text-muted">{project.galleryNote}</p>
        <p className="mt-4 font-mono text-[10px] tracking-[0.1em] text-muted/70 uppercase">
          No application screenshots supplied yet
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {project.screenshots.map((shot) => (
        <figure
          key={shot.src}
          className="overflow-hidden rounded-card border border-line bg-card"
        >
          <div className="relative aspect-[16/10] bg-ink">
            <Image
              src={shot.src}
              alt={shot.alt}
              fill
              sizes="(min-width: 640px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <figcaption className="px-4 py-3 text-[12px] leading-relaxed text-muted">
            {shot.caption}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
