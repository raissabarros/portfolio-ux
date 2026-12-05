"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import { ChevronRight } from "lucide-react";

import type { CaseStudy } from "@/lib/cases";
import { getCaseListSubtitle, getProcessRailForCase, getUxProcessForCase } from "@/lib/cases-ux";
import { cn } from "@/lib/utils";

import { CaseProcessScroll } from "@/components/cases-2/case-process-scroll";
import { CaseExternalLink } from "@/components/cases/case-external-link";
import { CaseStudyGallery } from "@/components/cases/case-study-gallery";

type Cases2WorkbenchProps = {
  cases: CaseStudy[];
};

export function Cases2Workbench({ cases }: Cases2WorkbenchProps) {
  const searchParams = useSearchParams();
  const requestedCase = searchParams.get("case");
  const requestedIndex = requestedCase
    ? cases.findIndex((item) => item.id === requestedCase)
    : -1;
  const initialIndex = requestedIndex === -1 ? 0 : requestedIndex;

  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (requestedIndex === -1) return;
    setActiveIndex(requestedIndex);
  }, [requestedIndex]);

  const active = cases[activeIndex] ?? cases[0];
  const steps = active ? getUxProcessForCase(active) : [];
  const rail = active ? getProcessRailForCase(active) : [];

  const selectIndex = useCallback((index: number) => {
    setActiveIndex(index);
  }, []);

  const handleListKeyDown = useCallback(
    (event: React.KeyboardEvent) => {
      if (event.key === "ArrowDown") {
        event.preventDefault();
        setActiveIndex((i) => Math.min(i + 1, cases.length - 1));
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        setActiveIndex((i) => Math.max(i - 1, 0));
      }
    },
    [cases.length],
  );

  if (!active) {
    return null;
  }

  return (
    <div className="cases-2-shell bg-blueprint">
      <div className="cases-2-frame mx-auto w-full max-w-[1200px] px-4 py-10 sm:px-6 sm:py-14">
        <header className="mb-8 text-center sm:mb-10">
          <span className="label-mono text-gradient-accent">Cases</span>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">Processo de UX</h1>
        </header>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,280px)_minmax(0,1fr)] lg:gap-8">
          <div
            ref={listRef}
            role="tablist"
            aria-label="Projetos"
            className="flex flex-col gap-2"
            onKeyDown={handleListKeyDown}
          >
            {cases.map((item, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  id={`case-tab-${item.id}`}
                  aria-selected={isActive}
                  aria-controls="case-process-panel"
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => selectIndex(index)}
                  className={cn(
                    "cases-2-list-item group relative flex w-full items-center gap-3 rounded-2xl border px-3 py-3 text-left transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none sm:px-4",
                    isActive
                      ? "cases-2-list-item-active border-white/20"
                      : "border-transparent bg-white/[0.03] hover:bg-white/[0.06]",
                  )}
                >
                  <span
                    className="relative flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/10"
                    style={{ background: item.artwork }}
                    aria-hidden
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold">{item.client}</span>
                    <span className="mt-0.5 block truncate text-xs text-muted-foreground">
                      {getCaseListSubtitle(item)}
                    </span>
                  </span>
                  {isActive ? (
                    <ChevronRight className="size-4 shrink-0 text-[var(--cases-2-accent)]" aria-hidden />
                  ) : null}
                </button>
              );
            })}
          </div>

          <article
            id="case-process-panel"
            role="tabpanel"
            aria-labelledby={`case-tab-${active.id}`}
            className="cases-2-detail-card surface-slab min-h-[420px] rounded-[1.75rem] p-5 sm:p-7 lg:p-8"
          >
            <div className="flex flex-col gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-3">
                <span
                  className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-white/10"
                  style={{ background: active.artwork }}
                  aria-hidden
                />
                <div>
                  <h2 className="text-xl font-semibold tracking-tight">{active.client}</h2>
                  <p className="mt-0.5 text-sm text-muted-foreground">{getCaseListSubtitle(active)}</p>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
                    {active.title}
                  </p>
                </div>
              </div>
              <span className="label-mono cases-2-process-pill shrink-0 self-start rounded-full px-3 py-1.5">
                Process flow
              </span>
            </div>

            <p className="label-mono mt-5 flex flex-wrap gap-x-2 gap-y-1 text-[0.625rem] text-muted-foreground/80">
              {rail.map((label, index) => (
                <span key={label} className="inline-flex items-center gap-2">
                  {index > 0 ? <span aria-hidden>—</span> : null}
                  {label}
                </span>
              ))}
            </p>

            <CaseProcessScroll steps={steps} />

            {active.flowDiagram ? (
              <figure className="mt-8 border-t border-white/10 pt-6">
                <figcaption className="label-mono mb-3 text-muted-foreground">
                  Mapa do fluxo
                </figcaption>
                <Image
                  src={active.flowDiagram.src}
                  alt={active.flowDiagram.alt}
                  width={1200}
                  height={720}
                  className="h-auto w-full rounded-2xl border border-white/10"
                />
              </figure>
            ) : null}
            {active.gallery && active.gallery.length > 0 ? (
              <section className="mt-8 border-t border-white/10 pt-6">
                <h3 className="label-mono mb-4 text-muted-foreground">Telas e entregas</h3>
                <CaseStudyGallery images={active.gallery} />
              </section>
            ) : null}
            <CaseExternalLink
              caseStudy={active}
              className="mt-8 border-white/10 [&_a]:border-cyan-400/25 [&_a]:bg-cyan-400/10 [&_a]:text-foreground [&_a]:hover:bg-cyan-400/18"
            />
          </article>
        </div>
      </div>
    </div>
  );
}