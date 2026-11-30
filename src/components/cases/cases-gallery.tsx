"use client";

import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import type { CaseStudy } from "@/data/cases";
import { accentVar, getCaseStudies, STATUS_LABEL } from "@/lib/cases";
import { cn } from "cn";

/**
 * Gallery that renders until the 3D cases component is moved into this repo.
 *
 * Same surface language as the timeline (`.surface-slab`, accent ramp, label
 * mono) so the site reads as one product. Swap this component out of
 * `app/cases/page.tsx` when the 3D piece lands — the data in `src/data/cases.ts`
 * is already shaped for either presentation.
 */
export function CasesGallery() {
  const entries = getCaseStudies();
  const prefersReducedMotion = useReducedMotion();

  if (entries.length === 0) {
    return (
      <div className="surface-slab mt-12 flex flex-col items-start gap-3 rounded-3xl p-8 sm:p-10">
        <p className="text-sm font-medium">No cases recorded yet</p>
        <p className="max-w-lg text-sm leading-relaxed text-muted-foreground">
          Add an entry to <code className="font-mono text-xs">src/data/cases.ts</code> and it
          will show up here on the next reload.
        </p>
      </div>
    );
  }

  return (
    <ol className="mt-12 flex flex-col gap-6">
      {entries.map((entry, index) => (
        <CaseCard
          key={entry.id}
          entry={entry}
          index={index}
          reduceMotion={Boolean(prefersReducedMotion)}
        />
      ))}
    </ol>
  );
}

function CaseCard({
  entry,
  index,
  reduceMotion,
}: {
  entry: CaseStudy;
  index: number;
  reduceMotion: boolean;
}) {
  const accent = accentVar(entry.accent);
  const Body = entry.href ? "a" : "div";

  return (
    <motion.li
      id={entry.id}
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.45, ease: "easeOut", delay: Math.min(index * 0.04, 0.2) }}
    >
      <Body
        {...(entry.href
          ? { href: entry.href, target: "_blank", rel: "noreferrer" }
          : {})}
        className={cn(
          "surface-slab group relative flex flex-col gap-5 overflow-hidden rounded-3xl p-6 sm:p-7",
          entry.href &&
            "transition-colors hover:border-white/20 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
        )}
      >
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-px"
          style={{
            background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
            opacity: entry.featured ? 1 : 0.35,
          }}
        />

        <header className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="label-mono" style={{ color: accent }}>
                {entry.client}
              </span>
              <span aria-hidden className="text-muted-foreground/50">
                ·
              </span>
              <span className="label-mono text-muted-foreground">{entry.year}</span>
              {entry.featured ? (
                <span
                  className="label-mono rounded-full px-2 py-1"
                  style={{
                    color: accent,
                    background: `color-mix(in oklab, ${accent} 16%, transparent)`,
                  }}
                >
                  Featured
                </span>
              ) : null}
            </div>
            <h2 className="text-2xl leading-snug font-semibold tracking-tight text-balance">
              {entry.title}
            </h2>
          </div>

          <span className="label-mono shrink-0 rounded-full border border-border px-2.5 py-1.5 text-muted-foreground">
            {STATUS_LABEL[entry.status]}
          </span>
        </header>

        <dl className="grid gap-5 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <dt className="label-mono text-muted-foreground">Problem</dt>
            <dd className="text-sm leading-relaxed text-foreground/85">{entry.problem}</dd>
          </div>
          <div className="flex flex-col gap-1.5">
            <dt className="label-mono text-muted-foreground">Outcome</dt>
            <dd className="text-sm leading-relaxed text-foreground/85">{entry.outcome}</dd>
          </div>
        </dl>

        <footer className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <p className="label-mono text-muted-foreground">{entry.role}</p>
          {entry.skills && entry.skills.length > 0 ? (
            <ul className="flex flex-wrap gap-1.5">
              {entry.skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-full border border-border px-2.5 py-1 font-mono text-[0.6875rem] tracking-wide text-foreground/70"
                >
                  {skill}
                </li>
              ))}
            </ul>
          ) : null}
          {entry.href ? (
            <span className="label-mono inline-flex items-center gap-1.5 text-foreground/70 transition-colors group-hover:text-foreground">
              Open
              <ArrowUpRight className="size-3.5" aria-hidden />
            </span>
          ) : null}
        </footer>
      </Body>
    </motion.li>
  );
}
