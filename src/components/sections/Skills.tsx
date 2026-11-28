import {
  Braces,
  Database,
  LayoutPanelTop,
  Server,
  Sparkles,
  Wrench,
  type LucideIcon,
} from "lucide-react";

import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { skillGroups, type SkillGroupKey } from "@/data/skills";

const icons: Record<SkillGroupKey, LucideIcon> = {
  languages: Braces,
  frontend: LayoutPanelTop,
  backend: Server,
  databases: Database,
  ai: Sparkles,
  tools: Wrench,
};

export function Skills() {
  return (
    <section id="skills" className="section bg-paper">
      <div className="shell">
        <Reveal>
          <SectionHeading
            eyebrow="Technical skills"
            title="The stack I build with."
            description="Grouped by how the tools are actually used, not by a proficiency score. Everything listed here has been used in a shipped project, coursework or active development."
          />
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {skillGroups.map((group, index) => {
            const Icon = icons[group.key];
            return (
              <Reveal key={group.key} delay={index * 0.05} className="h-full">
                <article className="group h-full rounded-card border border-line bg-card p-6 shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/35 hover:shadow-lift">
                  <div className="flex items-start justify-between">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-paper text-accent transition-colors group-hover:border-accent/30 group-hover:bg-accent group-hover:text-white">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.12em] text-muted/70">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-5 text-[17px] font-medium tracking-[-0.01em] text-foreground">
                    {group.title}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-muted">
                    {group.description}
                  </p>

                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <li key={item} className="tag">
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
