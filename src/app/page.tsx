import { ArrowDown, Info } from "lucide-react";

import { InteractiveTimeline } from "@/components/timeline/interactive-timeline";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import type { TimelineEntry } from "@/data/timeline";
import {
  countByKind,
  formatPeriod,
  getTimelineEntries,
  totalExperienceYears,
} from "@/lib/timeline";

export default function Home() {
  const stats = [
    { value: `${totalExperienceYears()}+`, label: "Years shipping" },
    { value: String(countByKind("experience")), label: "Roles" },
    { value: String(countByKind("certification")), label: "Certifications" },
  ];

  const latestRole = getTimelineEntries("experience")[0];
  const latestCertification = getTimelineEntries("certification")[0];

  return (
    <main className="relative isolate overflow-x-clip">
      <Ambience />

      <section className="mx-auto flex min-h-[88svh] w-full max-w-6xl items-center px-4 py-24 sm:px-8">
        <div className="grid w-full gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="flex flex-col gap-7">
            <div className="flex flex-wrap items-center gap-3">
              <span className="label-mono text-gradient-accent">Portfolio</span>
              <span aria-hidden className="h-px w-10 bg-border" />
              <SampleDataNotice />
            </div>

            <h1 className="text-5xl leading-[0.98] font-semibold tracking-tight text-balance sm:text-6xl">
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

          <LatestPanel role={latestRole} certification={latestCertification} />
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

/**
 * Fills the hero's second column with the two entries a visitor looks for first,
 * on a short stub of spine that previews the timeline's visual language.
 * Hidden below `lg`, where the column would only push the timeline further down.
 */
function LatestPanel({
  role,
  certification,
}: {
  role: TimelineEntry | undefined;
  certification: TimelineEntry | undefined;
}) {
  const items = [
    { kicker: "Currently", accent: "var(--glow-1)", entry: role },
    { kicker: "Latest credential", accent: "var(--glow-3)", entry: certification },
  ].filter((item): item is { kicker: string; accent: string; entry: TimelineEntry } =>
    Boolean(item.entry),
  );

  if (items.length === 0) return null;

  return (
    <div className="relative hidden lg:block">
      {/*
        The rail and the dots are both anchored to the left edge of the rows, so
        their alignment falls out of the layout instead of depending on a tuned
        negative offset that has to be kept in step with the row padding.
      */}
      <div aria-hidden className="timeline-spine-stub absolute top-3 bottom-3 left-[3px] w-px" />

      <ul className="flex flex-col gap-4">
        {items.map((item) => (
          <li key={item.kicker} className="flex items-start gap-8">
            <span
              aria-hidden
              className="mt-7 size-[7px] shrink-0 rounded-full"
              style={{ backgroundColor: item.accent, boxShadow: "0 0 0 4px var(--background)" }}
            />
            <div className="surface-slab flex flex-1 flex-col gap-2 rounded-2xl p-5">
              <span className="label-mono" style={{ color: item.accent }}>
                {item.kicker}
              </span>
              <p className="leading-snug font-semibold tracking-tight">{item.entry.title}</p>
              <p className="text-sm text-foreground/70">{item.entry.org}</p>
              <p className="label-mono mt-1 text-muted-foreground">{formatPeriod(item.entry)}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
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
 *
 * Every layer here is a static gradient. The glows were previously large circles
 * under `filter: blur(140px)`, which has to be re-rasterized whenever the layer
 * is invalidated and was the single most expensive paint on the page.
 */
function Ambience() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="ambience-glows absolute inset-0" />
      <div className="absolute inset-0 bg-blueprint [mask-image:radial-gradient(120%_80%_at_50%_0%,black,transparent_75%)] opacity-60" />
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-background to-transparent" />
    </div>
  );
}
