import { ArrowUpRight, Info } from "lucide-react";
import Link from "next/link";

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
    <>
      <section className="mx-auto flex min-h-[80svh] w-full max-w-6xl items-center px-4 py-20 sm:px-8">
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
          </div>

          <LatestPanel role={latestRole} certification={latestCertification} />
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 pb-28 sm:px-8">
        <h2 className="label-mono text-muted-foreground">Two ways in</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <SectionLink
            href="/timeline"
            kicker="Career timeline"
            title="Every role and every certification, in the order it happened"
            description="Roles and credentials on one spine, so you can see when each qualification landed against the work it came out of."
          />
          <SectionLink
            href="/cases"
            kicker="Selected cases"
            title="The projects, taken apart"
            description="A closer look at individual projects: the problem, the decisions behind the design, and what shipped."
          />
        </div>
      </section>
    </>
  );
}

function SectionLink({
  href,
  kicker,
  title,
  description,
}: {
  href: string;
  kicker: string;
  title: string;
  description: string;
}) {
  return (
    <Link
      href={href}
      className="surface-slab group relative flex flex-col gap-3 rounded-3xl p-6 transition-colors hover:border-white/20 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none sm:p-7"
    >
      <span className="label-mono text-gradient-accent">{kicker}</span>
      <p className="text-xl leading-snug font-semibold tracking-tight text-balance">{title}</p>
      <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
      <span className="label-mono mt-2 inline-flex items-center gap-2 text-foreground/70 transition-colors group-hover:text-foreground">
        Open
        <ArrowUpRight className="size-3.5" aria-hidden />
      </span>
    </Link>
  );
}

/**
 * Fills the hero's second column with the two entries a visitor looks for first,
 * on a short stub of spine that previews the timeline's visual language.
 * Hidden below `lg`, where the column would only push the page further down.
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
