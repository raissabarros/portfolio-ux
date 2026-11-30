import { site } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="mx-auto w-full max-w-6xl px-5 pb-20 sm:px-8">
      <div className="flex flex-col gap-2 border-t border-border pt-8 text-sm text-muted-foreground">
        <p>
          {site.name} · Built with Next.js, Tailwind CSS, Motion and Lenis.
        </p>
        <p className="font-mono text-xs">
          Content: src/data/site.ts · timeline.ts · cases.ts
        </p>
      </div>
    </footer>
  );
}
