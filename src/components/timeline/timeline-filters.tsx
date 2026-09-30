"use client";

import { motion } from "motion/react";
import { BadgeCheck, Briefcase, LayoutList, type LucideIcon } from "lucide-react";

import type { TimelineFilter } from "@/lib/timeline";
import { cn } from "cn";

const OPTIONS: ReadonlyArray<{ value: TimelineFilter; label: string; Icon: LucideIcon }> = [
  { value: "all", label: "Everything", Icon: LayoutList },
  { value: "experience", label: "Experience", Icon: Briefcase },
  { value: "certification", label: "Certifications", Icon: BadgeCheck },
];

interface TimelineFiltersProps {
  value: TimelineFilter;
  onChange: (value: TimelineFilter) => void;
  counts: Record<TimelineFilter, number>;
}

export function TimelineFilters({ value, onChange, counts }: TimelineFiltersProps) {
  return (
    /*
     * Stacks into full-width rows on narrow screens. Wrapping a horizontal row
     * instead left "Certifications" orphaned and centred on a second line.
     */
    <div
      role="group"
      aria-label="Filter timeline entries"
      className="surface-glass flex w-full flex-col gap-1 rounded-2xl p-1.5 sm:w-auto sm:flex-row"
    >
      {OPTIONS.map((option) => {
        const isSelected = value === option.value;

        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onChange(option.value)}
            className={cn(
              "relative flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium whitespace-nowrap transition-colors sm:justify-center",
              "focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
              isSelected ? "text-foreground" : "text-muted-foreground hover:text-foreground/80",
            )}
          >
            {isSelected ? (
              <motion.span
                layoutId="timeline-filter-pill"
                className="absolute inset-0 rounded-xl border border-white/10 bg-white/[0.07]"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
              />
            ) : null}
            <option.Icon className="relative size-4" aria-hidden />
            <span className="relative">{option.label}</span>
            <span className="relative ml-auto font-mono text-[0.6875rem] text-muted-foreground sm:ml-0">
              {counts[option.value]}
            </span>
          </button>
        );
      })}
    </div>
  );
}
