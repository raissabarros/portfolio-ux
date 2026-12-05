"use client";

import { useLenis } from "lenis/react";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Lenis keeps the previous scroll offset across client-side route changes, so
 * leaving a long `/timeline` and opening `/cases` can land at the bottom of the
 * folder stack. Reset scroll whenever the pathname changes.
 */
export function ScrollToTopOnNavigate() {
  const pathname = usePathname();
  const lenis = useLenis();
  const previousPath = useRef(pathname);

  useEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;

    if (lenis) {
      lenis.scrollTo(0, { immediate: true, force: true });
    }

    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [pathname, lenis]);

  return null;
}