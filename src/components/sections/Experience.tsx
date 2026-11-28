import { GraduationCap, MapPin } from "lucide-react";

import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { education, experience } from "@/data/experience";

export function Experience() {
  return (
    <section id="experience" className="section border-y border-line bg-card">
      <div className="shell">
        <Reveal>
          <SectionHeading
            eyebrow="Experience"
            title="Where I've shipped."
            description="Two engagements so far — a client product taken to production and an enterprise ERP built inside an agile team. Dates and scope are exactly as recorded."
          />
        </Reveal>

        <div className="mt-12 lg:mt-16">
          <ol className="relative border-l border-line">
            {experience.map((entry, index) => (
              <Reveal key={`${entry.company}-${entry.period}`} delay={index * 0.08}>
                <li className="relative pb-12 pl-6 last:pb-0 sm:pl-9">
                  <span
                    className="absolute top-1.5 -left-[5px] h-[9px] w-[9px] rounded-full border-2 border-card bg-accent"
                    aria-hidden="true"
                  />
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                    <span className="font-mono text-[11px] tracking-[0.1em] text-muted uppercase">
                      {entry.period}
                    </span>
                    <span className="h-1 w-1 rounded-full bg-line" aria-hidden="true" />
                    <span className="font-mono text-[10px] tracking-[0.08em] text-muted uppercase">
                      {entry.type}
                    </span>
                  </div>

                  <h3 className="mt-3 text-xl font-medium tracking-[-0.02em] text-foreground sm:text-2xl">
                    {entry.role}
                  </h3>
                  <p className="mt-1 text-[15px] text-accent">{entry.company}</p>
                  <p className="mt-1 inline-flex items-center gap-1.5 font-mono text-[11px] text-muted">
                    <MapPin className="h-3 w-3" aria-hidden="true" />
                    {entry.location}
                  </p>

                  <p className="mt-4 max-w-2xl text-[14px] leading-relaxed text-muted">
                    {entry.summary}
                  </p>

                  <ul className="mt-4 max-w-3xl space-y-2.5">
                    {entry.points.map((point) => (
                      <li key={point} className="flex gap-3 text-[14px] leading-relaxed text-foreground/80">
                        <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-accent/60" aria-hidden="true" />
                        {point}
                      </li>
                    ))}
                  </ul>

                  <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies used">
                    {entry.tech.map((tech) => (
                      <li key={tech} className="tag">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>

        <Reveal className="mt-14">
          <div className="rounded-card-lg border border-line bg-paper p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-card text-accent">
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
              </span>
              <h3 className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
                Education
              </h3>
            </div>

            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              {education.map((entry) => (
                <div key={entry.institution}>
                  <p className="font-mono text-[10px] tracking-[0.1em] text-muted uppercase">
                    {entry.period}
                  </p>
                  <p className="mt-2 text-[15px] font-medium text-foreground">
                    {entry.qualification}
                  </p>
                  <p className="mt-1 text-[14px] text-muted">{entry.institution}</p>
                  <p className="mt-2 text-[13px] text-foreground/70">{entry.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
