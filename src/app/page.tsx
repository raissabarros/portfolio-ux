import { ArrowUpRight, Info, Mail } from "lucide-react";
import Link from "next/link";

import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { site } from "@/data/site";
import type { TimelineEntry } from "@/data/timeline";
import { countCases } from "@/lib/cases";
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
    { value: String(countCases()), label: "Cases" },
  ];

  const latestRole = getTimelineEntries("experience")[0];
  const latestCertification = getTimelineEntries("certification")[0];

  const socialLinks = (
    [
      { href: site.links.github, label: "GitHub" },
      { href: site.links.linkedin, label: "LinkedIn" },
      { href: site.links.dribbble, label: "Dribbble" },
      { href: site.links.resume, label: "Resume" },
    ] as const
  ).filter((link) => link.href.length > 0);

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

            <div className="flex flex-col gap-2">
              <p className="label-mono text-muted-foreground">
                {site.role}
                {site.location ? ` · ${site.location}` : null}
              </p>
              <h1 className="text-5xl leading-[0.98] font-semibold tracking-tight text-balance sm:text-6xl">
                {site.tagline}
              </h1>
            </div>

            <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
              {site.about}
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

            <div className="mt-4 flex flex-wrap items-center gap-3">
              {site.email && !site.email.includes("example.com") ? (
                <a
                  href={`mailto:${site.email}`}
                  className="label-mono inline-flex items-center gap-2 rounded-full border border-border px-4 py-2.5 text-foreground/80 transition-colors hover:border-white/25 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                >
                  <Mail className="size-3.5" aria-hidden />
                  {site.email}
                </a>
              ) : null}
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="label-mono inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2.5 text-foreground/80 transition-colors hover:border-white/25 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                >
                  {link.label}
                  <ArrowUpRight className="size-3.5" aria-hidden />
                </a>
              ))}
            </div>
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
        Identity, roles, certifications and cases are placeholders. Edit
        src/data/site.ts, timeline.ts and cases.ts — nothing else needs changing
        for a content-only update.
      </TooltipContent>
    </Tooltip>
  );
}
