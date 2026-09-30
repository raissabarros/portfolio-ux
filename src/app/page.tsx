import { ArrowDown, Info } from "lucide-react";

import { InteractiveTimeline } from "@/components/timeline/interactive-timeline";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { countByKind, totalExperienceYears } from "@/lib/timeline";

export default function Home() {
  const stats = [
    { value: `${totalExperienceYears()}+`, label: "Years shipping" },
    { value: String(countByKind("experience")), label: "Roles" },
    { value: String(countByKind("certification")), label: "Certifications" },
  ];

  return (
    <main className="relative isolate overflow-x-clip">
      <Ambience />

      <section className="mx-auto flex min-h-[88svh] w-full max-w-6xl flex-col justify-center px-5 py-24 sm:px-8">
        <div className="flex flex-col gap-7">
          <div className="flex flex-wrap items-center gap-3">
            <span className="label-mono text-gradient-accent">Portfolio</span>
            <span aria-hidden className="h-px w-10 bg-border" />
            <SampleDataNotice />
          </div>

          <h1 className="max-w-3xl text-5xl leading-[0.98] font-semibold tracking-tight text-balance sm:text-6xl lg:text-7xl">
            The work, the proof, and exactly when each one landed.
          </h1>

          <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
            Most CVs separate what you did from what you studied, which hides the
            part that matters: the order. This one puts both on a single spine you
            read by scrolling.
          </p>

          <dl className="mt-2 flex flex-wrap gap-x-12 gap-y-6">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1.5">
                <dt className="label-mono text-muted-foreground">{stat.label}</dt>
                <dd className="font-mono text-3xl leading-none font-semibold tracking-tight tabular-nums">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>

          <a
            href="#timeline"
            className="label-mono mt-6 inline-flex w-fit items-center gap-2.5 rounded-full border border-border px-5 py-3 text-foreground/80 transition-colors hover:border-white/25 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            Start scrolling
            <ArrowDown className="size-3.5" aria-hidden />
          </a>
        </div>
      </section>

      <InteractiveTimeline />

      <footer className="mx-auto w-full max-w-6xl px-5 pb-20 sm:px-8">
        <div className="flex flex-col gap-2 border-t border-border pt-8 text-sm text-muted-foreground">
          <p>
            Built with Next.js, Tailwind CSS, Motion and Lenis. Everything on the
            timeline comes from a single file.
          </p>
          <p className="font-mono text-xs">src/data/timeline.ts</p>
        </div>
      </footer>
    </main>
  );
}

function SampleDataNotice() {
  return (
    <Tooltip>
      <TooltipTrigger className="label-mono inline-flex items-center gap-1.5 rounded-full border border-border px-2.5 py-1.5 text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
        <Info className="size-3" aria-hidden />
        Sample data
      </TooltipTrigger>
      <TooltipContent side="bottom" className="max-w-xs">
        Roles and certifications are placeholders. Replace the entries in
        src/data/timeline.ts with your own — nothing else needs editing.
      </TooltipContent>
    </Tooltip>
  );
}

/**
 * Fixed backdrop: two accent glows over a faint blueprint grid, faded out toward
 * the bottom so the grid never competes with the cards it sits behind.
 */
function Ambience() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-blueprint [mask-image:radial-gradient(120%_80%_at_50%_0%,black,transparent_75%)] opacity-60" />
      <div className="absolute -top-40 -left-32 size-[34rem] rounded-full bg-glow-1/20 blur-[140px]" />
      <div className="absolute top-1/3 -right-40 size-[38rem] rounded-full bg-glow-2/12 blur-[150px]" />
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-background to-transparent" />
    </div>
  );
}
