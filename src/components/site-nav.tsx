"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { site } from "@/data/site";
import { cn } from "cn";

const LINKS = [
  { href: "/", label: "Início" },
  { href: "/timeline", label: "Timeline" },
  { href: "/cases", label: "Cases" },
] as const;

function isNavActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  if (href === "/cases") return pathname === "/cases" || pathname.startsWith("/cases-2");
  return pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Sticky for the whole site, so the timeline's own sticky scrubber is offset to
 * sit just below it rather than underneath it.
 *
 * Opaque on purpose. A translucent bar would need `backdrop-filter`, and this
 * element is composited on every scroll frame — see the performance notes in the
 * README.
 */
export function SiteNav() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-8">
        <Link
          href="/"
          className="label-mono text-gradient-accent shrink-0 rounded-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          {site.name}
        </Link>

        <ul className="flex items-center gap-1">
          {LINKS.map((link) => {
            // "/" would otherwise prefix-match every route.
            const isActive = isNavActive(pathname, link.href);

            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "label-mono inline-flex rounded-full px-3 py-2 transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                    isActive
                      ? "bg-white/8 text-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
