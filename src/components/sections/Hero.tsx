"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowDownRight, Download, Mail } from "lucide-react";

import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { site } from "@/config/site";

const techHighlights = [
  "React.js",
  "Next.js",
  "JavaScript",
  "TypeScript",
  "Node.js",
  "Express.js",
  "Laravel",
  "PostgreSQL",
];

const profileFacts = [
  { label: "Based in", value: "New Delhi, India" },
  { label: "Focus", value: "Full-stack · AI integration" },
  { label: "Studying", value: "BCA, Maharaja Surajmal Institute" },
  { label: "CGPA", value: "9.01 / 10 through Semester 4" },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const reduceMotion = useReducedMotion();

  const enter = (delay: number) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 22 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: EASE },
        };

  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-ink pt-28 pb-16 text-white sm:pt-32 lg:pt-40 lg:pb-24"
    >
      {/* Atmosphere */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute -top-40 -right-24 h-[34rem] w-[34rem] rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(117,70,232,0.34) 0%, rgba(117,70,232,0.06) 55%, transparent 72%)",
          }}
        />
        <div
          className="absolute -bottom-48 -left-32 h-[30rem] w-[30rem] rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(167,139,250,0.16) 0%, transparent 68%)",
          }}
        />
        <div className="grid-texture absolute inset-0 opacity-[0.55] [mask-image:radial-gradient(ellipse_at_50%_20%,black_20%,transparent_78%)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink" />
      </div>

      <div className="shell">
        <div className="grid items-center gap-14 lg:grid-cols-[1.45fr_1fr] lg:gap-16">
          <div>
            <motion.div {...enter(0)}>
              <span className="inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.04] py-1.5 pr-3.5 pl-2.5 backdrop-blur">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-success opacity-60 motion-safe:animate-ping" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-success" />
                </span>
                <span className="font-mono text-[10px] tracking-[0.13em] text-white/70 uppercase">
                  {site.availability}
                </span>
              </span>
            </motion.div>

            <h1 className="mt-7 text-[2.55rem] leading-[1.02] font-medium tracking-[-0.045em] sm:text-[3.6rem] lg:text-[4.1rem]">
              <motion.span {...enter(0.08)} className="block">
                Building software
              </motion.span>
              <motion.span {...enter(0.16)} className="block">
                that solves
              </motion.span>
              <motion.span {...enter(0.24)} className="text-gradient block">
                real-world problems.
              </motion.span>
            </h1>

            <motion.p
              {...enter(0.34)}
              className="mt-7 font-mono text-[11px] tracking-[0.16em] text-white/50 uppercase sm:text-[12px]"
            >
              <span className="mr-3 inline-block h-3 w-px translate-y-0.5 bg-accent-soft" />
              {site.designation}
            </motion.p>

            <motion.p
              {...enter(0.4)}
              className="mt-5 max-w-xl text-[15px] leading-relaxed text-white/65 sm:text-base"
            >
              I&apos;m a Computer Applications student and developer passionate about
              building modern web applications, scalable backend systems and practical
              digital solutions. I enjoy turning ideas into functional products through
              clean code, thoughtful engineering and continuous learning.
            </motion.p>

            <motion.ul
              {...enter(0.48)}
              aria-label="Core technologies"
              className="mt-7 flex flex-wrap gap-1.5"
            >
              {techHighlights.map((tech) => (
                <li key={tech} className="tag-dark">
                  {tech}
                </li>
              ))}
            </motion.ul>

            <motion.div {...enter(0.56)} className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="#projects" className="btn btn-primary">
                Explore My Work
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a href={site.resumePath} download className="btn btn-glass">
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Resume
              </a>
            </motion.div>

            <motion.div
              {...enter(0.64)}
              className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/10 pt-6"
            >
              <span className="font-mono text-[10px] tracking-[0.12em] text-white/30 uppercase">
                Find me
              </span>
              <a
                href={site.socials.github}
                target="_blank"
                rel="noreferrer noopener"
                className="group inline-flex items-center gap-2 text-[13px] text-white/55 transition-colors hover:text-white"
              >
                <GithubIcon className="h-4 w-4" />
                GitHub
              </a>
              <a
                href={site.socials.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                className="group inline-flex items-center gap-2 text-[13px] text-white/55 transition-colors hover:text-white"
              >
                <LinkedinIcon className="h-4 w-4" />
                LinkedIn
              </a>
              <a
                href={site.socials.email}
                className="group inline-flex items-center gap-2 text-[13px] text-white/55 transition-colors hover:text-white"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Email
              </a>
            </motion.div>
          </div>

          {/* Profile snapshot */}
          <motion.aside
            {...enter(0.5)}
            className="relative w-full lg:mt-2"
            aria-label="Profile at a glance"
          >
            <div className="absolute -inset-3 -z-10 rounded-[26px] border border-white/[0.06]" aria-hidden="true" />
            <div className="overflow-hidden rounded-card-lg border border-white/12 bg-surface/70 backdrop-blur-xl">
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
                <span className="font-mono text-[10px] tracking-[0.14em] text-white/45 uppercase">
                  Profile / at a glance
                </span>
                <span className="flex gap-1.5" aria-hidden="true">
                  <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
                  <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
                  <span className="h-1.5 w-1.5 rounded-full bg-accent-soft/70" />
                </span>
              </div>

              <dl className="divide-y divide-white/[0.07] px-5">
                {profileFacts.map((fact) => (
                  <div key={fact.label} className="flex flex-col gap-1 py-4">
                    <dt className="font-mono text-[10px] tracking-[0.14em] text-white/35 uppercase">
                      {fact.label}
                    </dt>
                    <dd className="text-[14px] leading-snug text-white/85">{fact.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="border-t border-white/10 px-5 py-4">
                <p className="flex items-center gap-2 text-[12px] text-white/45">
                  <span className="h-1.5 w-1.5 rounded-full bg-success" aria-hidden="true" />
                  Available for internships &amp; freelance work
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between px-1 font-mono text-[9px] tracking-[0.14em] text-white/25 uppercase">
              <span>Portfolio — 2026</span>
              <span>28° 36′ N, 77° 12′ E</span>
            </div>
          </motion.aside>
        </div>

        <div className="mt-16 flex items-center gap-3 text-white/25 lg:mt-20">
          <ArrowDown className="h-3.5 w-3.5 motion-safe:animate-bounce" aria-hidden="true" />
          <span className="font-mono text-[10px] tracking-[0.16em] uppercase">
            Scroll to explore
          </span>
          <span className="h-px flex-1 bg-gradient-to-r from-white/15 to-transparent" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
