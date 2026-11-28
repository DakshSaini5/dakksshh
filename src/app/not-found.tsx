import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="bg-paper pt-32 pb-24 lg:pt-40 lg:pb-32">
      <div className="shell">
        <p className="font-mono text-[11px] tracking-[0.18em] text-accent uppercase">
          Error 404
        </p>
        <h1 className="mt-5 max-w-2xl text-[2.6rem] leading-[1.02] font-medium tracking-[-0.045em] text-foreground sm:text-[3.6rem]">
          This page doesn&apos;t exist.
        </h1>
        <p className="mt-5 max-w-md text-[15px] leading-relaxed text-muted">
          The link may be outdated, or the page may have moved. The work is still where
          you left it.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/" className="btn btn-dark">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back home
          </Link>
          <Link href="/#projects" className="btn btn-outline">
            View projects
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <p className="mt-12 border-t border-line pt-6 font-mono text-[10px] tracking-[0.12em] text-muted uppercase">
          If you expected something here, email Dakshhh98@gmail.com
        </p>
      </div>
    </section>
  );
}
