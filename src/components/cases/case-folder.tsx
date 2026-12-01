"use client";

import { ArrowUpRight, ChevronDown, FolderOpen } from "lucide-react";
import { motion, type Transition } from "motion/react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { CaseStudy } from "@/lib/cases";

export type FolderLayout = {
  y: number;
  x: number;
  z: number;
  rotateX: number;
  scale: number;
  opacity: number;
  panelHeight: number;
  tabHeight: number;
  tabLeft: number;
  tabWidth: number;
  /** Altura do conteúdo interno, fixa para não refluir durante a animação. */
  contentHeight: number;
};

type CaseFolderProps = {
  caseStudy: CaseStudy;
  index: number;
  total: number;
  isActive: boolean;
  isHovered: boolean;
  layout: FolderLayout;
  layoutTransition: Transition;
  panelTransition: Transition;
  contentTransition: Transition;
  onSelect: () => void;
  onPointerEnter: () => void;
  onPointerLeave: () => void;
  onFocus: () => void;
};

export function CaseFolder({
  caseStudy,
  index,
  total,
  isActive,
  isHovered,
  layout,
  layoutTransition,
  panelTransition,
  contentTransition,
  onSelect,
  onPointerEnter,
  onPointerLeave,
  onFocus,
}: CaseFolderProps) {
  const position = `${String(index + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;

  return (
    <motion.div
      className="folder-surface absolute inset-x-0 top-0 [transform-style:preserve-3d]"
      style={
        {
          "--folder-accent": caseStudy.accent,
          zIndex: isActive ? total + 2 : isHovered ? total + 1 : index,
          transformOrigin: "top center",
        } as React.CSSProperties
      }
      initial={false}
      animate={{
        x: layout.x,
        y: layout.y,
        z: layout.z,
        rotateX: layout.rotateX,
        scale: layout.scale,
        opacity: layout.opacity,
      }}
      transition={layoutTransition}
    >
      {/* Corpo da pasta: colapsa para uma faixa e expande ao ficar ativo. */}
      <motion.div
        className={cn(
          "folder-surface folder-panel absolute inset-x-0 overflow-hidden rounded-[22px]",
          !isActive && "cursor-pointer",
          isActive && "cursor-default",
        )}
        data-active={isActive}
        style={{ top: layout.tabHeight }}
        initial={false}
        animate={{ height: layout.panelHeight }}
        transition={panelTransition}
        onPointerEnter={onPointerEnter}
        onPointerLeave={onPointerLeave}
        // A faixa inteira da pasta fechada abre o case, não só o cabeçalho:
        // mirar uma linha de 70px em 3D é frustrante.
        onClick={
          isActive
            ? undefined
            : (event) => {
                if (event.target !== event.currentTarget) return;
                onSelect();
              }
        }
      >
        <div className="relative" style={{ height: layout.contentHeight }}>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              onSelect();
            }}
            onFocus={onFocus}
            aria-expanded={isActive}
            aria-controls={`case-panel-${caseStudy.id}`}
            aria-label={
              isActive ? `Fechar pasta ${caseStudy.tabLabel}` : `Abrir pasta ${caseStudy.tabLabel}`
            }
            className="group/head flex w-full cursor-pointer items-center gap-4 px-6 py-4 text-left outline-none sm:px-8 sm:py-5"
          >
            <motion.span
              className="grid size-9 shrink-0 place-items-center rounded-full"
              style={{ background: "color-mix(in oklab, var(--folder-accent) 22%, transparent)" }}
              initial={false}
              animate={{ rotate: isActive ? 0 : -12, opacity: isActive ? 1 : 0.72 }}
              transition={layoutTransition}
            >
              <FolderOpen
                className="size-4"
                style={{ color: "color-mix(in oklab, var(--folder-accent) 82%, white)" }}
              />
            </motion.span>

            <span className="min-w-0 flex-1">
              <span className="block truncate text-[15px] font-medium tracking-tight text-white/95 sm:text-base">
                {caseStudy.client}
              </span>
              <span className="mt-0.5 block truncate text-xs text-white/45">
                {caseStudy.role} · {caseStudy.year}
              </span>
            </span>

            <motion.span
              aria-hidden
              className="hidden shrink-0 font-mono text-[11px] tracking-widest text-white/35 sm:block"
              initial={false}
              animate={{ opacity: isActive ? 0 : 1 }}
              transition={contentTransition}
            >
              {position}
            </motion.span>

            <motion.span
              aria-hidden
              className="grid size-8 shrink-0 place-items-center rounded-full ring-1 ring-white/12 ring-inset"
              initial={false}
              animate={{
                opacity: isActive ? 1 : isHovered ? 0.85 : 0.35,
                rotate: isActive ? 180 : 0,
              }}
              transition={panelTransition}
            >
              <ChevronDown className="size-4 text-white/80" />
            </motion.span>
          </button>

          <motion.div
            id={`case-panel-${caseStudy.id}`}
            role="region"
            aria-hidden={!isActive}
            inert={!isActive}
            className={cn("px-6 pb-7 sm:px-8 sm:pb-8", !isActive && "select-none")}
            initial={false}
            animate={{
              opacity: isActive ? 1 : 0,
              y: isActive ? 0 : 14,
            }}
            transition={contentTransition}
          >
            <div className="h-px w-full bg-white/8" />

            <div
              className={cn(
                "mt-6 grid gap-7 lg:gap-9",
                caseStudy.flowDiagram
                  ? "lg:grid-cols-[minmax(0,1fr)_minmax(220px,42%)] lg:items-start"
                  : "lg:grid-cols-[minmax(0,1fr)_248px]",
              )}
            >
              <div className="min-w-0">
                <h3 className="text-balance text-xl font-medium leading-snug tracking-tight text-white sm:text-2xl">
                  {caseStudy.title}
                </h3>
                {caseStudy.outcomes && caseStudy.outcomes.length > 0 ? (
                  <div className="mt-4 space-y-3 max-w-prose">
                    {caseStudy.context ? (
                      <p className="text-pretty text-sm leading-relaxed text-white/55">
                        {caseStudy.context}
                      </p>
                    ) : null}
                    {caseStudy.action ? (
                      <p className="text-pretty text-sm leading-relaxed text-white/55">
                        {caseStudy.action}
                      </p>
                    ) : null}
                    <div
                      className="rounded-2xl border border-white/10 px-4 py-4 sm:px-5 sm:py-5"
                      style={{
                        background:
                          "color-mix(in oklab, var(--folder-accent) 9%, oklch(0.2 0.02 274))",
                      }}
                    >
                      <p className="label-mono text-[0.65rem] text-white/45">Resultado</p>
                      <ul className="mt-3 grid grid-cols-1 gap-x-6 gap-y-2.5 text-sm leading-relaxed text-white/88 sm:grid-cols-2">
                        {caseStudy.outcomes.map((item) => (
                          <li key={item} className="flex gap-2.5">
                            <span
                              className="mt-2 size-1.5 shrink-0 rounded-full"
                              style={{
                                background: "color-mix(in oklab, var(--folder-accent) 70%, white)",
                              }}
                              aria-hidden
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ) : (
                  <p className="mt-3 max-w-prose text-pretty text-sm leading-relaxed text-white/60">
                    {caseStudy.summary}
                  </p>
                )}

                {caseStudy.services.length > 0 ? (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {caseStudy.services.map((service) => (
                      <Badge
                        key={service}
                        variant="outline"
                        className="h-auto rounded-full border-white/12 bg-white/4 px-3 py-1 text-[11px] font-normal text-white/65"
                      >
                        {service}
                      </Badge>
                    ))}
                  </div>
                ) : null}

                {caseStudy.metrics.length > 0 ? (
                  <dl
                    className={cn(
                      "mt-7 border-t border-white/8 pt-5",
                      caseStudy.metrics.length === 1
                        ? "max-w-xs"
                        : "grid grid-cols-3 gap-4",
                    )}
                  >
                    {caseStudy.metrics.map((metric) => (
                      <div key={metric.label}>
                        <dt className="text-[11px] leading-tight text-white/40">{metric.label}</dt>
                        <dd
                          className="mt-1 text-lg font-medium tracking-tight sm:text-xl"
                          style={{ color: "color-mix(in oklab, var(--folder-accent) 78%, white)" }}
                        >
                          {metric.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                ) : null}

                {caseStudy.highlightTags && caseStudy.highlightTags.length > 0 ? (
                  <ul
                    className="mt-7 flex flex-wrap gap-2 border-t border-white/8 pt-5"
                    aria-label="Entregáveis em destaque"
                  >
                    {caseStudy.highlightTags.map((tag) => (
                      <li key={tag}>
                        <span
                          className="inline-flex rounded-full border px-3.5 py-1.5 text-xs font-medium tracking-tight text-white/90"
                          style={{
                            borderColor: "color-mix(in oklab, var(--folder-accent) 45%, white)",
                            backgroundColor: "color-mix(in oklab, var(--folder-accent) 18%, transparent)",
                          }}
                        >
                          {tag}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>

              {caseStudy.flowDiagram ? (
                <figure className="min-w-0 lg:sticky lg:top-2">
                  <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-2">
                    {/* Propositalmente em baixa resolução; sem upscaling nem filtros de nitidez. */}
                    <img
                      src={caseStudy.flowDiagram.src}
                      alt={caseStudy.flowDiagram.alt}
                      width={640}
                      height={480}
                      className="mx-auto max-h-[min(480px,58vh)] w-full object-contain object-center"
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                    />
                  </div>
                </figure>
              ) : (
                <div className="flex flex-col gap-4">
                  <div
                    className="relative h-40 overflow-hidden rounded-2xl ring-1 ring-white/10 ring-inset lg:h-52"
                    style={{ backgroundImage: caseStudy.artwork }}
                  >
                    <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_120%,oklch(0_0_0/0.55),transparent_70%)]" />
                    <span className="absolute bottom-3 left-4 font-mono text-[11px] tracking-wider text-white/75">
                      {caseStudy.folderName}
                    </span>
                  </div>

                  <Button
                    asChild
                    variant="secondary"
                    size="lg"
                    className="h-11 w-full justify-between rounded-full border border-white/12 bg-white/8 px-5 text-white hover:bg-white/14"
                  >
                    <a href={caseStudy.href}>
                      Ver o case completo
                      <ArrowUpRight className="size-4" />
                    </a>
                  </Button>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Aba da pasta, pintada por último para cobrir a borda superior do corpo. */}
      <div
        aria-hidden
        onClick={(event) => {
          event.stopPropagation();
          onSelect();
        }}
        onPointerEnter={onPointerEnter}
        onPointerLeave={onPointerLeave}
        className="folder-surface folder-tab absolute top-0 cursor-pointer rounded-t-[13px]"
        style={{
          left: layout.tabLeft,
          width: layout.tabWidth,
          height: layout.tabHeight + 2,
        }}
      >
        <div className="flex h-full items-center gap-2 pr-3 pl-3.5" style={{ height: layout.tabHeight }}>
          <motion.span
            className="size-1.5 shrink-0 rounded-full"
            style={{ background: "var(--folder-accent)" }}
            initial={false}
            animate={{ opacity: isActive ? 1 : 0.4, scale: isActive ? 1 : 0.8 }}
            transition={layoutTransition}
          />
          <motion.span
            className="truncate font-mono text-[11px] tracking-wide"
            initial={false}
            animate={{ color: isActive ? "oklch(1 0 0 / 0.92)" : "oklch(1 0 0 / 0.68)" }}
            transition={layoutTransition}
          >
            {caseStudy.tabLabel}
          </motion.span>
        </div>
      </div>
    </motion.div>
  );
}
