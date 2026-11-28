import { Award, GraduationCap, Medal, Trophy, type LucideIcon } from "lucide-react";

import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { achievements, type AchievementKind } from "@/data/achievements";

const icons: Record<AchievementKind, LucideIcon> = {
  award: Trophy,
  recognition: Medal,
  course: GraduationCap,
};

const labels: Record<AchievementKind, string> = {
  award: "Award",
  recognition: "Recognition",
  course: "Course",
};

export function Achievements() {
  return (
    <section id="achievements" className="section border-y border-line bg-card">
      <div className="shell">
        <Reveal>
          <SectionHeading
            eyebrow="Achievements"
            title="Competition-tested."
            description="Hackathons are where I test how fast I can turn an idea into a working build with a team. These are the results I can verify."
          />
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16">
          {achievements.map((item, index) => {
            const Icon = icons[item.kind];
            return (
              <Reveal key={item.title} delay={index * 0.06} className="h-full">
                <article className="group flex h-full flex-col rounded-card border border-line bg-paper p-6 transition-colors duration-300 hover:border-accent/30 sm:p-7">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-card text-accent">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[9px] tracking-[0.12em] text-muted uppercase">
                        {labels[item.kind]}
                      </span>
                      <span className="font-mono text-[10px] tracking-[0.08em] text-muted">
                        {item.year}
                      </span>
                    </div>
                  </div>

                  <h3 className="mt-5 text-[17px] leading-snug font-medium tracking-[-0.01em] text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 font-mono text-[11px] tracking-[0.04em] text-accent">
                    {item.event}
                  </p>
                  <p className="mt-3 text-[13px] leading-relaxed text-muted">
                    {item.detail}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
