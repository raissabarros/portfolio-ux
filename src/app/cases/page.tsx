import type { Metadata } from "next";

import { CasesGallery } from "@/components/cases/cases-gallery";
import { countCases } from "@/lib/cases";

export const metadata: Metadata = {
  title: "Cases",
  description: "Selected projects, taken apart: the problem, the decisions and what shipped.",
};

export default function CasesPage() {
  const total = countCases();

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-24 sm:px-8 sm:py-32">
      <header className="flex flex-col gap-4">
        <span className="label-mono text-gradient-accent">Selected cases</span>
        <h1 className="max-w-2xl text-4xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-5xl">
          The projects, taken apart
        </h1>
        <p className="max-w-xl text-base leading-relaxed text-muted-foreground">
          A closer look at individual projects: the problem each one started from, the
          decisions behind the design, and what actually shipped.
          {total > 0 ? (
            <>
              {" "}
              <span className="text-foreground/70">{total} recorded</span>
              {" — "}
              content comes from{" "}
              <code className="font-mono text-xs">src/data/cases.ts</code>.
            </>
          ) : null}
        </p>
      </header>

      {/*
        Drop-in point for the 3D cases component. Until it is moved into this
        repository, CasesGallery renders the same data with the timeline's
        surface language so the page is usable tonight.
      */}
      <CasesGallery />
    </section>
  );
}
