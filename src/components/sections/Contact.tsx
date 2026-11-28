import { ArrowUpRight, Download, Mail } from "lucide-react";

import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/config/site";

const channels = [
  {
    label: "Email",
    value: site.email,
    href: site.socials.email,
    icon: Mail,
    external: false,
  },
  {
    label: "LinkedIn",
    value: "in/dakshsaini05",
    href: site.socials.linkedin,
    icon: LinkedinIcon,
    external: true,
  },
  {
    label: "GitHub",
    value: "DakshSaini5",
    href: site.socials.github,
    icon: GithubIcon,
    external: true,
  },
  {
    label: "Resume",
    value: "PDF · download",
    href: site.resumePath,
    icon: Download,
    external: false,
  },
];

export function Contact() {
  return (
    <section id="contact" className="relative isolate overflow-hidden bg-ink text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute -top-32 left-1/2 h-[26rem] w-[42rem] -translate-x-1/2 rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(ellipse, rgba(117,70,232,0.26) 0%, transparent 68%)",
          }}
        />
        <div className="grid-texture absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_50%_0%,black_10%,transparent_70%)]" />
      </div>

      <div className="shell py-20 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-accent-soft/60" />
                <p className="eyebrow text-accent-soft">Contact</p>
              </div>
              <h2 className="mt-5 max-w-2xl text-[2.1rem] leading-[1.05] font-medium tracking-[-0.04em] sm:text-[3rem] lg:text-[3.5rem]">
                Have a project or opportunity in mind?{" "}
                <span className="text-gradient">Let&apos;s connect.</span>
              </h2>
              <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-white/60">
                I&apos;m always open to meaningful collaborations, freelance opportunities
                and software engineering internships. Feel free to reach out.
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a href={site.socials.email} className="btn btn-primary">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Email Me
                </a>
                <a href={site.resumePath} download className="btn btn-glass">
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download Resume
                </a>
              </div>

              <a
                href={site.socials.email}
                className="group mt-9 inline-block max-w-full font-mono text-[clamp(1rem,4vw,1.35rem)] tracking-[-0.01em] text-white/80 transition-colors hover:text-white"
              >
                <span className="break-all">{site.email}</span>
                <span className="mt-2 block h-px w-full origin-left scale-x-100 bg-white/20 transition-colors group-hover:bg-accent-soft" />
              </a>
            </Reveal>
          </div>

          <Reveal delay={0.12}>
            <div className="overflow-hidden rounded-card-lg border border-white/12 bg-white/[0.035]">
              <p className="border-b border-white/10 px-5 py-3.5 font-mono text-[10px] tracking-[0.14em] text-white/40 uppercase">
                Direct channels
              </p>
              <ul className="divide-y divide-white/[0.07]">
                {channels.map((channel) => {
                  const Icon = channel.icon;
                  return (
                    <li key={channel.label}>
                      <a
                        href={channel.href}
                        {...(channel.external
                          ? { target: "_blank", rel: "noreferrer noopener" }
                          : { download: channel.href === site.resumePath ? true : undefined })}
                        className="group flex items-center gap-4 px-5 py-4 transition-colors hover:bg-white/[0.04]"
                      >
                        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/12 text-white/60 transition-colors group-hover:border-accent-soft/40 group-hover:text-white">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block font-mono text-[9px] tracking-[0.14em] text-white/35 uppercase">
                            {channel.label}
                          </span>
                          <span className="mt-0.5 block truncate text-[14px] text-white/80 group-hover:text-white">
                            {channel.value}
                          </span>
                        </span>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 text-white/25 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white/60"
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>

            <p className="mt-5 px-1 font-mono text-[9px] leading-relaxed tracking-[0.1em] text-white/30 uppercase">
              Usually replies within one working day · {site.location}
            </p>
          </Reveal>
        </div>

        <Reveal className="mt-16 border-t border-white/10 pt-8 lg:mt-20">
          <p className="text-[clamp(1.4rem,4.4vw,2.6rem)] leading-tight font-medium tracking-[-0.035em] text-white/25">
            {site.tagline}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
