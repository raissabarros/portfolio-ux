"use client";

import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionStyle,
} from "motion/react";
import { ArrowUpRight, BadgeCheck, Briefcase } from "lucide-react";
import { useCallback, useEffect, useRef } from "react";

import type { TimelineEntry } from "@/data/timeline";
import { formatDuration, formatPeriod, getYear, isOngoing, monogram } from "@/lib/timeline";
import { cn } from "cn";

/**
 * Experiences and certifications each own one end of the accent ramp, so the
 * two kinds stay distinguishable even when the filter is set to "all".
 */
const KIND_STYLES = {
  experience: {
    label: "Experience",
    Icon: Briefcase,
    accent: "var(--glow-1)",
    accentSoft: "color-mix(in oklab, var(--glow-1) 22%, transparent)",
  },
  certification: {
    label: "Certification",
    Icon: BadgeCheck,
    accent: "var(--glow-3)",
    accentSoft: "color-mix(in oklab, var(--glow-3) 22%, transparent)",
  },
} as const;

/**
 * Keyframe positions for the 3D pass, as a fraction of the card's trip across
 * the viewport. The tilt ramps across nearly the whole trip rather than
 * resolving early — front-loading it put the steep angles below the fold, so by
 * the time a card was comfortably in view it already looked flat.
 *
 * The narrow 0.44–0.56 plateau is the one stretch where the card sits square to
 * the viewer, which is what keeps its body text readable.
 */
const TILT = [0, 0.44, 0.56, 1];

const POINTER_SPRING = { stiffness: 220, damping: 26, mass: 0.4 };

/** Side of the square sheen sprite, in px. Also used to centre it on the cursor. */
const SHEEN_SIZE = 420;

interface TimelineCardProps {
  entry: TimelineEntry;
  index: number;
  /** Which side of the spine this row sits on at `md` and up. */
  side: "left" | "right";
  isActive: boolean;
  onActivate: (index: number) => void;
}

export function TimelineCard({ entry, index, side, isActive, onActivate }: TimelineCardProps) {
  const rowRef = useRef<HTMLLIElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const kind = KIND_STYLES[entry.kind];
  const ongoing = isOngoing(entry);
  const tiltDirection = side === "left" ? -1 : 1;

  // 0 → row's top edge is entering from the bottom of the viewport.
  // 1 → row's bottom edge has reached the top of the viewport.
  //
  // Used directly, with no spring in between: Lenis already hands us an eased
  // scroll position, so spring-smoothing the derived progress only added a
  // second animation loop per card — ten of them running every frame — for a
  // lag that is barely perceptible once the scroll itself is already smooth.
  const { scrollYProgress: pass } = useScroll({
    target: rowRef,
    offset: ["start 95%", "end 5%"],
  });

  const opacity = useTransform(pass, [0, 0.16, 0.56, 0.94], [0, 1, 1, 0.34]);
  const y = useTransform(pass, TILT, [70, 0, 0, -58]);
  const rotateY = useTransform(pass, TILT, [
    tiltDirection * 30,
    0,
    0,
    tiltDirection * -22,
  ]);
  const rotateX = useTransform(pass, TILT, [15, 0, 0, -11]);
  const translateZ = useTransform(pass, TILT, [-170, 0, 0, -130]);
  const scale = useTransform(pass, TILT, [0.92, 1, 1, 0.95]);
  const fadeOnly = useTransform(pass, [0, 0.15], [0, 1]);

  // Pointer parallax, normalised to -0.5…0.5 across the card.
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const hoverRotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-9, 9]), POINTER_SPRING);
  const hoverRotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [7, -7]), POINTER_SPRING);
  // The spring reads `sheenTarget`, so the target is what gets set — writing to a
  // spring's own output would just be overridden by its source on the next frame.
  const sheenTarget = useMotionValue(0);
  const sheenOpacity = useSpring(sheenTarget, POINTER_SPRING);

  // The sheen is a fixed-size sprite that gets translated under the cursor. It
  // used to be a `radial-gradient` string rebuilt from the pointer position on
  // every frame, which meant re-rasterizing the gradient and repainting the
  // whole card continuously while hovering. Moving it is compositor-only work.
  const sheenX = useMotionValue(-SHEEN_SIZE);
  const sheenY = useMotionValue(-SHEEN_SIZE);

  // A thin band across the middle of the viewport decides which entry the
  // progress rail and spine treat as current.
  const inFocusBand = useInView(rowRef, { margin: "-45% 0px -45% 0px" });
  useEffect(() => {
    if (inFocusBand) onActivate(index);
  }, [inFocusBand, index, onActivate]);

  const handlePointerMove = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (prefersReducedMotion || event.pointerType !== "mouse") return;
      const bounds = cardRef.current?.getBoundingClientRect();
      if (!bounds) return;
      const offsetX = event.clientX - bounds.left;
      const offsetY = event.clientY - bounds.top;
      pointerX.set(offsetX / bounds.width - 0.5);
      pointerY.set(offsetY / bounds.height - 0.5);
      sheenX.set(offsetX - SHEEN_SIZE / 2);
      sheenY.set(offsetY - SHEEN_SIZE / 2);
      sheenTarget.set(1);
    },
    [pointerX, pointerY, prefersReducedMotion, sheenTarget, sheenX, sheenY],
  );

  const handlePointerLeave = useCallback(() => {
    pointerX.set(0);
    pointerY.set(0);
    sheenTarget.set(0);
  }, [pointerX, pointerY, sheenTarget]);

  const passStyle: MotionStyle = prefersReducedMotion
    ? { opacity: fadeOnly }
    : { opacity, y, rotateX, rotateY, z: translateZ, scale };

  return (
    <li
      ref={rowRef}
      id={entry.id}
      className="relative scroll-mt-32 pl-10 md:grid md:grid-cols-2 md:gap-x-14 md:pl-0 lg:gap-x-20"
    >
      <SpineNode accent={kind.accent} isActive={isActive} ongoing={ongoing} />

      {/* Card column */}
      <div
        className={cn(
          "perspective-stage md:row-start-1",
          side === "left" ? "md:col-start-1" : "md:col-start-2",
        )}
      >
        {/* No `will-change` here: nine cards each pinned to their own composited
            3D layer costs more than the re-rasterization it saves, especially
            without a GPU. */}
        <motion.div style={passStyle} className="preserve-3d">
          <motion.div
            ref={cardRef}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            style={{ rotateX: hoverRotateX, rotateY: hoverRotateY }}
            className="surface-slab relative overflow-hidden rounded-3xl p-6 sm:p-7"
          >
            {/* Pointer-tracked specular sheen. */}
            <motion.div
              aria-hidden
              style={{
                x: sheenX,
                y: sheenY,
                opacity: sheenOpacity,
                width: SHEEN_SIZE,
                height: SHEEN_SIZE,
                background: `radial-gradient(closest-side, color-mix(in oklab, ${kind.accent} 26%, transparent), transparent)`,
              }}
              className="pointer-events-none absolute top-0 left-0"
            />

            {/* Accent edge that lights up while the entry is the active one. */}
            <motion.div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-0 h-px"
              style={{ background: `linear-gradient(90deg, transparent, ${kind.accent}, transparent)` }}
              animate={{ opacity: isActive ? 1 : 0.25 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
            />

            <div className="relative flex flex-col gap-5">
              <header className="flex items-start gap-4">
                <Monogram org={entry.org} accent={kind.accent} accentSoft={kind.accentSoft} />

                <div className="min-w-0 flex-1">
                  <h3 className="text-balance text-lg leading-snug font-semibold tracking-tight sm:text-xl">
                    {entry.title}
                  </h3>
                  <p className="mt-1 truncate text-sm text-foreground/75">{entry.org}</p>
                  {entry.orgDetail ? (
                    <p className="mt-0.5 text-xs text-muted-foreground">{entry.orgDetail}</p>
                  ) : null}
                </div>

                {/* Collapses to icon-only on narrow cards rather than disappearing,
                    so the kind stays legible without relying on colour alone. */}
                <span
                  className="label-mono inline-flex shrink-0 items-center gap-1.5 rounded-full px-2 py-1.5 sm:px-2.5"
                  style={{
                    color: kind.accent,
                    backgroundColor: kind.accentSoft,
                  }}
                >
                  <kind.Icon className="size-3" aria-hidden />
                  <span className="sr-only sm:not-sr-only">{kind.label}</span>
                </span>
              </header>

              <div className="label-mono flex flex-wrap items-center gap-x-3 gap-y-2 text-muted-foreground">
                <span className="text-foreground/80">{formatPeriod(entry)}</span>
                {entry.kind === "experience" ? (
                  <>
                    <Dot />
                    <span>{formatDuration(entry.start, entry.end)}</span>
                  </>
                ) : null}
                {entry.location ? (
                  <>
                    <Dot />
                    <span>{entry.location}</span>
                  </>
                ) : null}
                {ongoing ? (
                  <span
                    className="label-mono inline-flex items-center gap-1.5 rounded-full px-2 py-1"
                    style={{ color: kind.accent, backgroundColor: kind.accentSoft }}
                  >
                    <span
                      className="size-1.5 animate-pulse rounded-full"
                      style={{ backgroundColor: kind.accent }}
                    />
                    Current
                  </span>
                ) : null}
              </div>

              <p className="text-sm leading-relaxed text-foreground/80">{entry.summary}</p>

              {entry.highlights?.length ? (
                <ul className="flex flex-col gap-2.5">
                  {entry.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-3 text-sm leading-relaxed text-foreground/70">
                      <span
                        aria-hidden
                        className="mt-[0.4375rem] size-1.5 shrink-0 rotate-45"
                        style={{ backgroundColor: kind.accent }}
                      />
                      {highlight}
                    </li>
                  ))}
                </ul>
              ) : null}

              {entry.credentialId ? (
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-2xl border border-border/70 bg-white/[0.02] px-4 py-3">
                  <span className="label-mono text-muted-foreground">Credential</span>
                  <span className="font-mono text-xs text-foreground/80">{entry.credentialId}</span>
                  {entry.credentialUrl ? (
                    <a
                      href={entry.credentialUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="label-mono ml-auto inline-flex items-center gap-1 rounded-full underline-offset-4 transition-colors hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                      style={{ color: kind.accent }}
                    >
                      Verify
                      <ArrowUpRight className="size-3" aria-hidden />
                    </a>
                  ) : null}
                </div>
              ) : null}

              {entry.skills?.length ? (
                <ul className="flex flex-wrap gap-2">
                  {entry.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full border border-border/70 bg-white/[0.03] px-3 py-1 text-xs text-foreground/70"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Opposite column: an oversized year that acts as a scale marker. */}
      <div
        aria-hidden
        className={cn(
          "hidden md:row-start-1 md:flex md:items-start md:pt-6",
          side === "left" ? "md:col-start-2 md:justify-start" : "md:col-start-1 md:justify-end",
        )}
      >
        <motion.span
          className="font-mono text-6xl leading-none font-semibold tracking-tighter lg:text-7xl"
          animate={{
            opacity: isActive ? 0.85 : 0.14,
            color: isActive ? kind.accent : "oklch(1 0 0)",
          }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          {getYear(entry.start)}
        </motion.span>
      </div>
    </li>
  );
}

function SpineNode({
  accent,
  isActive,
  ongoing,
}: {
  accent: string;
  isActive: boolean;
  ongoing: boolean;
}) {
  return (
    <span aria-hidden className="absolute top-8 left-4 z-10 -translate-x-1/2 md:left-1/2">
      <span className="relative flex size-4 items-center justify-center">
        <motion.span
          className="absolute inset-0 rounded-full"
          style={{ backgroundColor: accent }}
          animate={{ opacity: isActive ? 0.28 : 0, scale: isActive ? 2.6 : 1 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        />
        <motion.span
          className="relative size-2.5 rounded-full"
          style={{
            backgroundColor: accent,
            // Punches the node out of the spine line running behind it.
            boxShadow: "0 0 0 4px var(--background)",
          }}
          animate={{ scale: isActive ? 1.25 : 0.72, opacity: isActive ? 1 : 0.5 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        />
        {ongoing ? (
          <span
            className="node-halo absolute inset-0 rounded-full border"
            style={{ borderColor: accent }}
          />
        ) : null}
      </span>
    </span>
  );
}

function Monogram({
  org,
  accent,
  accentSoft,
}: {
  org: string;
  accent: string;
  accentSoft: string;
}) {
  return (
    <span
      aria-hidden
      className="grid size-11 shrink-0 place-items-center rounded-2xl border font-mono text-sm font-semibold tracking-tight"
      style={{ color: accent, backgroundColor: accentSoft, borderColor: accentSoft }}
    >
      {monogram(org)}
    </span>
  );
}

function Dot() {
  return <span aria-hidden className="size-1 rounded-full bg-muted-foreground/50" />;
}
