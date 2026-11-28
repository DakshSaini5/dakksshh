import { ArrowDown, ArrowRight } from "lucide-react";
import { Fragment } from "react";

import type { ArchitectureLayer } from "@/data/projects";

interface ArchitectureDiagramProps {
  layers: ArchitectureLayer[];
  caption?: string;
}

export function ArchitectureDiagram({ layers, caption }: ArchitectureDiagramProps) {
  return (
    <figure className="rounded-card-lg border border-white/10 bg-ink p-5 text-white sm:p-7">
      <div className="flex items-center justify-between gap-4">
        <p className="eyebrow text-accent-soft">System architecture</p>
        <span className="font-mono text-[10px] tracking-[0.12em] text-white/35 uppercase">
          {layers.length} layers
        </span>
      </div>

      <div className="mt-6 flex flex-col gap-2 lg:flex-row lg:items-stretch">
        {layers.map((layer, i) => (
          <Fragment key={layer.label}>
            <div className="flex-1 rounded-xl border border-white/10 bg-white/[0.035] p-4">
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-mono text-[11px] tracking-[0.08em] text-accent-soft uppercase">
                  {layer.label}
                </span>
                <span className="font-mono text-[10px] text-white/25">
                  0{i + 1}
                </span>
              </div>
              <p className="mt-1 text-[13px] text-white/45">{layer.role}</p>
              <ul className="mt-4 space-y-2">
                {layer.items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-[13px] leading-snug text-white/80">
                    <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-accent-soft/70" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {i < layers.length - 1 ? (
              <div className="flex shrink-0 items-center justify-center py-0.5 lg:w-6 lg:py-0" aria-hidden="true">
                <ArrowRight className="hidden h-4 w-4 text-white/25 lg:block" />
                <ArrowDown className="h-4 w-4 text-white/25 lg:hidden" />
              </div>
            ) : null}
          </Fragment>
        ))}
      </div>

      {caption ? (
        <figcaption className="mt-5 font-mono text-[10px] leading-relaxed tracking-[0.08em] text-white/35 uppercase">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
