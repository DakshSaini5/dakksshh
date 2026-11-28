"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Download, Menu, X } from "lucide-react";

import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { navItems, site } from "@/config/site";
import { cn } from "@/lib/utils";

export function Nav() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isHome) {
      setActive("");
      return;
    }

    const sections = navItems
      .map((item) => document.getElementById(item.section))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.25, 0.6] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [isHome, pathname]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const transparent = isHome && !scrolled && !open;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        transparent
          ? "bg-transparent"
          : "border-b border-line/80 bg-paper/85 backdrop-blur-xl",
      )}
    >
      <div className="shell flex h-16 items-center justify-between gap-4 lg:h-[72px]">
        <Link
          href="/"
          className={cn(
            "group inline-flex items-baseline text-[19px] font-medium tracking-[-0.03em] transition-colors",
            transparent ? "text-white" : "text-foreground",
          )}
          aria-label="Daksh Saini — home"
        >
          {site.wordmark}
          <span className="text-accent transition-transform duration-300 group-hover:translate-x-0.5">
            .
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex">
          {navItems.map((item) => {
            const isActive = active === item.section && isHome;
            return (
              <Link
                key={item.label}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "relative rounded-full px-3 py-2 text-[13px] transition-colors duration-200",
                  transparent
                    ? "text-white/65 hover:text-white"
                    : "text-muted hover:text-foreground",
                  isActive && (transparent ? "text-white" : "text-foreground"),
                )}
              >
                {item.label}
                {isActive ? (
                  <motion.span
                    layoutId="nav-active-indicator"
                    className={cn(
                      "absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full",
                      transparent ? "bg-accent-soft" : "bg-accent",
                    )}
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 380, damping: 32 }
                    }
                  />
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <a
            href={site.resumePath}
            download
            className={cn(
              "btn px-4 py-2.5 text-[13px]",
              transparent ? "btn-glass" : "btn-dark",
            )}
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Download Resume
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className={cn(
            "inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors lg:hidden",
            transparent
              ? "border-white/20 text-white hover:bg-white/10"
              : "border-line text-foreground hover:bg-card",
          )}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            initial={reduceMotion ? undefined : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-line bg-paper lg:hidden"
          >
            <nav aria-label="Mobile" className="shell flex flex-col py-3">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between border-b border-line/70 py-3.5 text-[15px] text-foreground last:border-b-0"
                >
                  {item.label}
                  <span className="font-mono text-[10px] text-muted">
                    {String(navItems.indexOf(item) + 1).padStart(2, "0")}
                  </span>
                </Link>
              ))}

              <div className="mt-4 flex flex-col gap-3 pb-4">
                <a href={site.resumePath} download className="btn btn-dark w-full">
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download Resume
                </a>
                <div className="flex items-center gap-2">
                  <a
                    href={site.socials.github}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="btn btn-outline flex-1"
                  >
                    <GithubIcon className="h-4 w-4" />
                    GitHub
                  </a>
                  <a
                    href={site.socials.linkedin}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="btn btn-outline flex-1"
                  >
                    <LinkedinIcon className="h-4 w-4" />
                    LinkedIn
                  </a>
                </div>
              </div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
