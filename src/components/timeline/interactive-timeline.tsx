"use client";

import { useLenis } from "lenis/react";
import { SearchX } from "lucide-react";
import {
  motion,
  useMotionTemplate,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useCallback, useMemo, useRef, useState } from "react";

import { TimelineCard } from "@/components/timeline/timeline-card";
import { TimelineFilters } from "@/components/timeline/timeline-filters";
import { countByKind, getTimelineEntries, getYear, type TimelineFilter } from "@/lib/timeline";

export function InteractiveTimeline() {
  const [filter, setFilter] = useState<TimelineFilter>("all");
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const lenis = useLenis();

  const entries = useMemo(() => getTimelineEntries(filter), [filter]);

  const counts = useMemo<Record<TimelineFilter, number>>(
    () => ({
      all: countByKind("experience") + countByKind("certification"),
      experience: countByKind("experience"),
      certification: countByKind("certification"),
    }),
    [],
  );

  // Progress along the list, measured against the same 60% line the cards use to
  // decide what is "current", so the spine and the scrubber stay in agreement.
  // No spring, for the same reason the cards no longer use one: Lenis already
  // eases the scroll position this is derived from.
  const { scrollYProgress: spineProgress } = useScroll({
    target: listRef,
    offset: ["start 60%", "end 60%"],
  });

  // Revealing a full-height gradient by clipping keeps the colour ramp at a
  // fixed scale; animating scaleY would squash the whole ramp into the fill.
  const spineRemaining = useTransform(spineProgress, [0, 1], [100, 0]);
  const spineFilled = useTransform(spineProgress, [0, 1], [0, 100]);
  const spineClip = useMotionTemplate`inset(0 0 ${spineRemaining}% 0)`;
  const spineHeadTop = useMotionTemplate`${spineFilled}%`;

  const handleFilterChange = useCallback(
    (next: TimelineFilter) => {
      setFilter(next);
      setActiveIndex(0);

      // Only pull the reader back when the section header has already scrolled
      // off — otherwise they are at the top already and a jump would be noise.
      const section = sectionRef.current;
      // Offset clears the sticky site nav, which would otherwise cover the
      // section header we are scrolling back to.
      if (section && section.getBoundingClientRect().top < 72) {
        lenis?.scrollTo(section, { offset: -80 });
      }
    },
    [lenis],
  );

  const handleActivate = useCallback((index: number) => setActiveIndex(index), []);

  const boundedIndex = Math.min(activeIndex, Math.max(entries.length - 1, 0));
  const activeEntry = entries[boundedIndex];

  return (
    <section
      ref={sectionRef}
      id="timeline"
      className="relative mx-auto w-full max-w-6xl scroll-mt-20 px-4 py-24 sm:px-8 sm:py-32"
    >
      <header className="flex flex-col gap-8">
        <div className="flex flex-col gap-4">
          <span className="label-mono text-gradient-accent">Timeline de carreira</span>
          <h2 className="max-w-2xl text-4xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-5xl">
            Cada cargo e cada certificação, na ordem em que aconteceram
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-muted-foreground">
            Role a página para atravessar a timeline. Cargos e certificações
            compartilham a mesma coluna, para você ver quando cada formação entrou
            em relação ao trabalho que ela acompanhou.
          </p>
        </div>

        <TimelineFilters value={filter} onChange={handleFilterChange} counts={counts} />
      </header>

      {entries.length === 0 ? (
        <EmptyState />
      ) : (
        <>
          <Scrubber
            progress={spineProgress}
            position={boundedIndex + 1}
            total={entries.length}
            year={activeEntry ? getYear(activeEntry.start) : null}
            label={activeEntry?.title ?? ""}
          />

          {/*
            Keyed on the filter so React swaps the list outright. A crossfade here
            would keep both lists in flow and briefly double the page height.
          */}
          <motion.div
            key={filter}
            ref={listRef}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="relative mt-10"
          >
            {/*
              2px rather than a hairline: at 1px the fill's colour ramp washes out
              to the same grey as the unfilled track behind it.
            */}
            <div
              aria-hidden
              className="timeline-spine absolute top-0 bottom-0 left-4 w-0.5 -translate-x-1/2 md:left-1/2"
            >
              <motion.div
                className="absolute inset-0"
                style={{
                  clipPath: spineClip,
                  background:
                    "linear-gradient(to bottom, var(--spine-from), var(--spine-mid) 55%, var(--spine-to))",
                }}
              />
              {/* Travelling head that marks the reading position. */}
              <motion.div
                className="absolute left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full"
                style={{
                  top: spineHeadTop,
                  background: "var(--glow-2)",
                  // Kept small: this shadow is re-rasterized on every scroll
                  // frame as the head travels, and a 24px blur over a 6px
                  // spread was a far larger region to repaint than it looked.
                  boxShadow: "0 0 10px 2px color-mix(in oklab, var(--glow-2) 45%, transparent)",
                }}
              />
            </div>

            <ol className="flex flex-col gap-14 md:gap-24">
              {entries.map((entry, index) => (
                <TimelineCard
                  key={entry.id}
                  entry={entry}
                  index={index}
                  side={index % 2 === 0 ? "left" : "right"}
                  isActive={index === boundedIndex}
                  onActivate={handleActivate}
                />
              ))}
            </ol>
          </motion.div>
        </>
      )}
    </section>
  );
}

interface ScrubberProps {
  progress: MotionValue<number>;
  position: number;
  total: number;
  year: number | null;
  label: string;
}

/**
 * Sticks to the top of the viewport while the timeline is on screen and reports
 * where the reader is: year, entry title, and how far through the list.
 */
function Scrubber({ progress, position, total, year, label }: ScrubberProps) {
  const pad = (value: number) => String(value).padStart(2, "0");

  return (
    <div className="pointer-events-none sticky top-[4.5rem] z-30 mt-10 flex justify-center">
      <div className="surface-slab pointer-events-auto flex w-full max-w-md items-center gap-4 rounded-2xl px-4 py-3">
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <div className="flex items-baseline gap-2.5">
            <span className="font-mono text-base leading-none font-semibold tabular-nums">
              {year ?? "—"}
            </span>
            <span className="min-w-0 flex-1 truncate text-xs text-muted-foreground">{label}</span>
          </div>
          <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full w-full origin-left rounded-full"
              style={{
                scaleX: progress,
                background:
                  "linear-gradient(to right, var(--spine-from), var(--spine-mid), var(--spine-to))",
              }}
            />
          </div>
        </div>
        <span className="label-mono shrink-0 tabular-nums text-muted-foreground">
          {pad(position)} / {pad(total)}
        </span>
      </div>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="surface-slab mt-10 flex flex-col items-center gap-3 rounded-3xl px-6 py-16 text-center">
      <SearchX className="size-6 text-muted-foreground" aria-hidden />
      <p className="text-sm font-medium">Nada registrado neste filtro ainda</p>
      <p className="max-w-sm text-sm text-muted-foreground">
        Adicione uma entrada em{" "}
        <code className="font-mono text-xs">src/data/timeline.ts</code> e ela
        aparece aqui no próximo reload.
      </p>
    </div>
  );
}
