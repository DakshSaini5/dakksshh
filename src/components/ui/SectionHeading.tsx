import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  tone?: "light" | "dark";
  action?: ReactNode;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  tone = "light",
  action,
  className,
}: SectionHeadingProps) {
  const dark = tone === "dark";

  return (
    <div
      className={cn(
        "flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between",
        className,
      )}
    >
      <div className="max-w-2xl">
        <div className="flex items-center gap-3">
          <span className={cn("h-px w-8", dark ? "bg-white/25" : "bg-accent/50")} />
          <p className={cn("eyebrow", dark ? "text-accent-soft" : "text-accent")}>{eyebrow}</p>
        </div>
        <h2
          className={cn(
            "mt-4 text-[2rem] leading-[1.08] font-medium tracking-[-0.03em] sm:text-[2.75rem] lg:text-[3.25rem]",
            dark ? "text-white" : "text-foreground",
          )}
        >
          {title}
        </h2>
        {description ? (
          <p
            className={cn(
              "mt-4 max-w-xl text-[15px] leading-relaxed",
              dark ? "text-white/60" : "text-muted",
            )}
          >
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
