import { MapPin } from "lucide-react";

import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/config/site";

const interests = [
  "Software development",
  "Football",
  "Fitness",
  "Technology exploration",
  "Continuous learning",
];

export function About() {
  return (
    <section id="about" className="section bg-paper">
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-[1fr_0.8fr] lg:gap-20">
          <div>
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-accent/50" />
                <p className="eyebrow text-accent">About me</p>
              </div>
              <h2 className="mt-4 max-w-xl text-[2rem] leading-[1.08] font-medium tracking-[-0.03em] text-foreground sm:text-[2.75rem] lg:text-[3.25rem]">
                Engineering with a practical bias.
              </h2>
            </Reveal>

            <Reveal delay={0.06}>
              <div className="mt-7 max-w-xl space-y-5 text-[15px] leading-relaxed text-muted">
                <p>
                  I&apos;m a Computer Applications student and developer interested in
                  building technology that makes a practical difference. My work spans
                  frontend engineering, backend development and AI-powered applications.
                </p>
                <p>
                  I care about the parts of a product that are easy to skip: the schema
                  behind the API, the loading state when the network drops, the permission
                  check that has to live on the server. That is usually where a project
                  earns trust.
                </p>
                <p>
                  Beyond technology, my background as a competitive football athlete has
                  taught me discipline, teamwork and consistency. I enjoy exploring new
                  technologies, participating in hackathons and challenging myself with
                  projects that push my capabilities.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-8">
                <p className="font-mono text-[10px] tracking-[0.14em] text-muted uppercase">
                  Outside the editor
                </p>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {interests.map((interest) => (
                    <li key={interest} className="tag">
                      {interest}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.08}>
            <div className="rounded-card-lg border border-line bg-card p-6 shadow-card sm:p-8">
              <div className="flex items-center gap-4">
                <div
                  className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-accent/20 bg-gradient-to-br from-accent to-[#4c2aa8] text-xl font-medium tracking-tight text-white"
                  aria-hidden="true"
                >
                  DS
                </div>
                <div>
                  <p className="text-lg font-medium tracking-[-0.01em] text-foreground">
                    {site.name}
                  </p>
                  <p className="text-[13px] text-muted">{site.designation}</p>
                  <p className="mt-1.5 inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.06em] text-muted uppercase">
                    <MapPin className="h-3 w-3" aria-hidden="true" />
                    {site.location}
                  </p>
                </div>
              </div>

              <div className="mt-7 space-y-4 border-t border-line pt-6">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.12em] text-muted uppercase">
                    Currently
                  </p>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-foreground/80">
                    BCA student at Maharaja Surajmal Institute, building full-stack and
                    AI-powered products alongside coursework.
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] tracking-[0.12em] text-muted uppercase">
                    Looking for
                  </p>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-foreground/80">
                    Software engineering internships and freelance builds where I can own
                    a feature from schema to interface.
                  </p>
                </div>
              </div>

              <div className="mt-7 rounded-xl border border-line bg-paper p-4">
                <p className="font-mono text-[9px] tracking-[0.14em] text-muted uppercase">
                  Working principle
                </p>
                <p className="mt-2 text-[14px] leading-snug font-medium text-foreground">
                  &ldquo;{site.tagline}&rdquo;
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
