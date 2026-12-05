"use client";

import { ReactLenis } from "lenis/react";
import { useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

import { ScrollToTopOnNavigate } from "@/components/scroll-to-top-on-navigate";

/**
 * Lenis drives the page's inertial scrolling, which is what gives the timeline
 * its glide instead of the step-per-notch feel of a native wheel event.
 *
 * Lenis still writes to the real scroll position, so `useScroll` inside the
 * timeline keeps working untouched.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <ReactLenis
      root
      options={{
        // `lerp` beats `duration` for wheel input: it eases toward the target
        // continuously instead of restarting a timed tween on every notch.
        lerp: prefersReducedMotion ? 1 : 0.085,
        wheelMultiplier: 0.85,
        touchMultiplier: 1.6,
        smoothWheel: !prefersReducedMotion,
        syncTouch: false,
        // Lets in-page links ease to their target instead of jumping, which the
        // browser would otherwise do natively behind Lenis's back.
        anchors: !prefersReducedMotion,
      }}
    >
      <ScrollToTopOnNavigate />
      {children}
    </ReactLenis>
  );
}
