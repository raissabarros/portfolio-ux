import { ArrowLeft, FolderOpen } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Cases",
  description: "Selected projects, taken apart: the problem, the decisions and what shipped.",
};

/*
 * Placeholder route. It exists now so the 3D cases component has a home to be
 * moved into, and so the nav is complete while that work is still outside this
 * repository. Replace this body with the component; the page already inherits
 * the fonts, colour tokens, backdrop and smooth scroll from the root layout.
 */
export default function CasesPage() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-24 sm:px-8 sm:py-32">
      <header className="flex flex-col gap-4">
        <span className="label-mono text-gradient-accent">Selected cases</span>
        <h1 className="max-w-2xl text-4xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-5xl">
          The projects, taken apart
        </h1>
        <p className="max-w-xl text-base leading-relaxed text-muted-foreground">
          A closer look at individual projects: the problem each one started from,
          the decisions behind the design, and what actually shipped.
        </p>
      </header>

      <div className="surface-slab mt-12 flex flex-col items-start gap-4 rounded-3xl p-8 sm:p-10">
        <span className="flex size-10 items-center justify-center rounded-full bg-white/5">
          <FolderOpen className="size-5 text-muted-foreground" aria-hidden />
        </span>

        <h2 className="text-xl font-semibold tracking-tight">This page is still empty</h2>

        <p className="max-w-lg text-sm leading-relaxed text-muted-foreground">
          The 3D cases component lives outside this repository for now. Once it is
          moved in, it renders here and inherits the colour tokens, typography and
          smooth scrolling the rest of the site already uses — nothing has to be
          configured a second time.
        </p>

        <Link
          href="/timeline"
          className="label-mono mt-2 inline-flex items-center gap-2.5 rounded-full border border-border px-5 py-3 text-foreground/80 transition-colors hover:border-white/25 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          <ArrowLeft className="size-3.5" aria-hidden />
          See the timeline instead
        </Link>
      </div>
    </section>
  );
}
