import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";

import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { navItems, site } from "@/config/site";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink text-white">
      <div className="shell py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr] md:gap-12">
          <div>
            <Link
              href="/"
              className="inline-flex items-baseline text-xl font-medium tracking-[-0.03em]"
            >
              {site.wordmark}
              <span className="text-accent-soft">.</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/55">
              Full-stack developer building production-grade web applications and
              AI-powered tools.
            </p>
            <p className="mt-6 font-mono text-[10px] tracking-[0.14em] text-white/35 uppercase">
              {site.location}
            </p>
          </div>

          <nav aria-label="Footer">
            <p className="eyebrow text-white/35">Navigate</p>
            <ul className="mt-4 space-y-2.5">
              {navItems.slice(1).map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-sm text-white/60 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="eyebrow text-white/35">Elsewhere</p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href={site.socials.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white"
                >
                  <GithubIcon className="h-4 w-4" />
                  GitHub
                  <ArrowUpRight className="h-3 w-3 text-white/25 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </li>
              <li>
                <a
                  href={site.socials.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white"
                >
                  <LinkedinIcon className="h-4 w-4" />
                  LinkedIn
                  <ArrowUpRight className="h-3 w-3 text-white/25 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </li>
              <li>
                <a
                  href={site.socials.email}
                  className="group inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Email
                  <ArrowUpRight className="h-3 w-3 text-white/25 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[10px] tracking-[0.1em] text-white/35 uppercase">
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p className="font-mono text-[10px] tracking-[0.1em] text-white/35 uppercase">
            Built with Next.js, Tailwind CSS &amp; Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
