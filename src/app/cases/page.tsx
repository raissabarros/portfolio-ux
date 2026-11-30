import { Suspense } from "react";
import type { Metadata } from "next";
import { MousePointer2 } from "lucide-react";

import { CasesSection } from "@/components/cases/cases-section";
import { caseStudies } from "@/data/cases";

export const metadata: Metadata = {
  title: "Cases",
  description:
    "Selected projects in a 3D folder stack: context, decisions, and what changed after shipping.",
};

function StackSkeleton() {
  return (
    <div className="space-y-3" aria-hidden>
      <div className="h-[460px] w-full animate-pulse rounded-[22px] bg-white/[0.04]" />
      {[0, 1, 2, 3].map((index) => (
        <div
          key={index}
          className="h-[88px] w-full animate-pulse rounded-[22px] bg-white/[0.04]"
        />
      ))}
    </div>
  );
}

export default function CasesPage() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-24 sm:px-8 sm:py-32">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex max-w-2xl flex-col gap-4">
          <span className="label-mono text-gradient-accent">Selected cases</span>
          <h1 className="text-4xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-5xl">
            Five folders, five projects that made it out of the draft.
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-muted-foreground">
            Each case lives in a folder in the stack. Open the tab you care about and
            the content comes forward: context, what was decided, and what changed
            after it shipped. Content comes from{" "}
            <code className="font-mono text-xs">src/data/cases.ts</code>.
          </p>
        </div>
        <p className="label-mono flex items-center gap-2 text-muted-foreground">
          <MousePointer2 className="size-3.5" aria-hidden />
          <span className="hidden sm:inline">Arrow keys to navigate</span>
          <span className="sm:hidden">Tap a tab to open</span>
        </p>
      </header>

      <div aria-labelledby="cases-stack" className="mt-16 sm:mt-20">
        <h2 id="cases-stack" className="sr-only">
          Folder stack of case studies
        </h2>
        {/* useSearchParams needs a Suspense boundary for the route to stay static. */}
        <Suspense fallback={<StackSkeleton />}>
          <CasesSection cases={caseStudies} />
        </Suspense>
      </div>
    </section>
  );
}
