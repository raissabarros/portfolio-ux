"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { FolderOpen } from "lucide-react";
import { motion, useReducedMotion, type Transition } from "motion/react";

import { CaseFolder, type FolderLayout } from "@/components/cases/case-folder";
import type { CaseStudy } from "@/lib/cases";

type Geometry = {
  /** Altura da aba que sobe acima do corpo da pasta. */
  tabHeight: number;
  /** Passo vertical entre pastas fechadas (aba + faixa de título visível). */
  stride: number;
  /** Altura do corpo quando a pasta está aberta. */
  openPanel: number;
  /** Sobra do corpo que fica escondida atrás da pasta seguinte. */
  bleed: number;
  /** Deslocamento em Z entre pastas vizinhas, em px. */
  depthStep: number;
  tabWidth: number;
  tabStride: number;
  tabColumns: number;
};

const DESKTOP_GEOMETRY: Geometry = {
  tabHeight: 38,
  stride: 108,
  openPanel: 476,
  bleed: 54,
  depthStep: 18,
  tabWidth: 188,
  tabStride: 96,
  tabColumns: 5,
};

const MOBILE_GEOMETRY: Geometry = {
  tabHeight: 32,
  stride: 94,
  openPanel: 700,
  bleed: 34,
  depthStep: 8,
  tabWidth: 148,
  tabStride: 34,
  tabColumns: 3,
};

/**
 * Elevações em Z, somadas à profundidade base da pasta. O lift de hover precisa
 * ser menor que `depthStep`: o corpo de uma pasta fechada é mais alto que o
 * passo da pilha (a sobra de `bleed` fica escondida atrás da vizinha), então se
 * ela passar à frente da pasta seguinte essa sobra cobre a aba da vizinha.
 * O da pasta aberta pode ser grande porque `openShift` abre espaço embaixo.
 */
const ACTIVE_LIFT = 72;
const HOVER_LIFT = 15;

const PERSPECTIVE = 1700;
/** Ponto de fuga vertical do palco, em px a partir do topo. */
const PERSPECTIVE_ORIGIN_Y = 320;

/** Respiro entre o fim da pasta aberta e a aba da pasta seguinte. */
const TAB_CLEARANCE = 8;
/** Quanto a pasta sob o cursor escorrega para o lado, como puxada da gaveta. */
const HOVER_SLIDE = 10;

const SOFT_EASE = [0.16, 1, 0.3, 1] as const;

/** Inclinação fixa do palco (antes vinha do tilt com o cursor). */
const STAGE_ROTATE_X = 5;

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

/**
 * Onde um ponto do palco acaba na tela depois da perspectiva. Como o ponto de
 * fuga está a `PERSPECTIVE_ORIGIN_Y` do topo, uma pasta que avança no eixo Z
 * não cresce a partir da própria borda superior: ela se afasta do ponto de fuga
 * nas duas direções. Por isso o deslocamento entre pastas é calculado em
 * coordenadas de tela, e não somando a altura extra ao layout.
 */
function project(y: number, z: number) {
  const scale = PERSPECTIVE / (PERSPECTIVE - z);
  return PERSPECTIVE_ORIGIN_Y + (y - PERSPECTIVE_ORIGIN_Y) * scale;
}

/** Inverso de `project`: que `y` de layout aparece em `screenY`. */
function unproject(screenY: number, z: number) {
  const scale = PERSPECTIVE / (PERSPECTIVE - z);
  return PERSPECTIVE_ORIGIN_Y + (screenY - PERSPECTIVE_ORIGIN_Y) / scale;
}

type CaseFolderStackProps = {
  cases: CaseStudy[];
  /** Pasta aberta na primeira renderização. */
  defaultIndex?: number;
};

/** `-1` = nenhuma pasta aberta. */
const NONE_OPEN = -1;

export function CaseFolderStack({ cases, defaultIndex = 0 }: CaseFolderStackProps) {
  const [activeIndex, setActiveIndex] = useState(defaultIndex);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // Acompanha `defaultIndex` para que um link como /cases?case=trilha troque a
  // pasta aberta mesmo quando a página não remonta. Ajustar durante o render é
  // o caminho recomendado para reagir a uma prop: um efeito aqui renderizaria
  // a pasta errada por um quadro antes de corrigir.
  const [appliedDefault, setAppliedDefault] = useState(defaultIndex);
  if (appliedDefault !== defaultIndex) {
    setAppliedDefault(defaultIndex);
    setActiveIndex(clamp(defaultIndex, 0, Math.max(0, cases.length - 1)));
  }

  // Precisa começar com um valor fixo, igual ao que o servidor usaria. Ler
  // `window.matchMedia` aqui faria o primeiro render do cliente divergir do
  // HTML do servidor; a medição real acontece no efeito abaixo.
  const [isDesktop, setIsDesktop] = useState(true);

  const prefersReducedMotion = useReducedMotion();
  const geometry = isDesktop ? DESKTOP_GEOMETRY : MOBILE_GEOMETRY;

  useEffect(() => {
    const query = window.matchMedia("(min-width: 768px)");
    const sync = () => setIsDesktop(query.matches);

    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLDivElement>) => {
      const step = event.key === "ArrowDown" || event.key === "ArrowRight" ? 1 : event.key === "ArrowUp" || event.key === "ArrowLeft" ? -1 : 0;
      if (step === 0) return;

      event.preventDefault();
      setActiveIndex((current) => clamp(current + step, 0, cases.length - 1));
    },
    [cases.length],
  );

  /** Abertura da pasta: easing longo. Hover (Z/x) não usa isso — evita clarão com delay. */
  const panelTransition = useMemo<Transition>(
    () =>
      prefersReducedMotion
        ? { duration: 0.16, ease: "linear" }
        : { duration: 0.82, ease: SOFT_EASE },
    [prefersReducedMotion],
  );

  const layoutTransition = useMemo<Transition>(
    () =>
      prefersReducedMotion
        ? { duration: 0.16, ease: "linear" }
        : { duration: 0.34, ease: SOFT_EASE },
    [prefersReducedMotion],
  );

  const closedPanel = geometry.stride - geometry.tabHeight + geometry.bleed;

  // A profundidade base cresce com o índice: cada pasta precisa estar à frente
  // da anterior para cobri-la, como numa gaveta vista de cima. As elevações são
  // somadas a essa base para nunca inverter a ordem.
  // `prefersReducedMotion` não entra aqui de propósito: profundidade estática
  // não é movimento, e o servidor não tem como saber a preferência do usuário.
  // Fazer a geometria depender dela quebrava a hidratação, porque o servidor
  // renderizava a altura do palco e a inclinação com a preferência desligada.
  const depthOf = (index: number, active: number) =>
    index * geometry.depthStep + (index === active ? ACTIVE_LIFT : 0);

  // Deslocamento das pastas abaixo da aberta, resolvido em coordenadas de tela
  // para que a aba da pasta seguinte caia logo depois do corpo expandido.
  const shiftBelow = (active: number) => {
    const activeBottom = project(
      active * geometry.stride + geometry.tabHeight + geometry.openPanel,
      depthOf(active, active),
    );
    const nextTabTop = unproject(activeBottom + TAB_CLEARANCE, depthOf(active + 1, active));
    return Math.round(nextTabTop - (active + 1) * geometry.stride);
  };

  const openShift = activeIndex >= 0 ? shiftBelow(activeIndex) : 0;

  // A altura do palco é o pior caso entre todas as pastas abertas, para que
  // trocar de pasta não empurre o resto da página para cima e para baixo.
  const lastIndex = cases.length - 1;
  const stageHeight =
    activeIndex >= 0
      ? Math.max(
          0,
          ...cases.map((_, active) => {
            const y = lastIndex * geometry.stride + (lastIndex > active ? shiftBelow(active) : 0);
            const panel = lastIndex === active ? geometry.openPanel : closedPanel;
            return project(y + geometry.tabHeight + panel, depthOf(lastIndex, active));
          }),
        ) + 8
      : project(
          lastIndex * geometry.stride + geometry.tabHeight + closedPanel,
          depthOf(lastIndex, NONE_OPEN),
        ) + 8;

  const layoutFor = (index: number): FolderLayout => {
    const isActive = activeIndex >= 0 && index === activeIndex;
    const isHovered = hoveredIndex === index && !isActive;
    const distance = activeIndex < 0 ? index : Math.abs(index - activeIndex);

    let y = index * geometry.stride;
    if (activeIndex >= 0 && index > activeIndex) y += openShift;

    return {
      y,
      x: isHovered && !prefersReducedMotion ? HOVER_SLIDE : 0,
      z: depthOf(index, activeIndex) + (isHovered && !prefersReducedMotion ? HOVER_LIFT : 0),
      rotateX: isActive ? 0 : isHovered ? 0.8 : 2.2,
      scale: isActive ? 1 : 1 - clamp(distance, 0, 4) * 0.004,
      opacity: 1,
      panelHeight: isActive ? geometry.openPanel : closedPanel,
      tabHeight: geometry.tabHeight,
      tabLeft: 18 + (index % geometry.tabColumns) * geometry.tabStride,
      tabWidth: geometry.tabWidth,
      contentHeight: geometry.openPanel,
    };
  };

  if (cases.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-white/15 bg-white/[0.03] px-6 py-16 text-center">
        <FolderOpen className="mx-auto size-6 text-white/30" />
        <p className="mt-4 text-base font-medium text-white/80">Nenhum case publicado ainda</p>
        <p className="mx-auto mt-2 max-w-sm text-pretty text-sm leading-relaxed text-white/45">
          As pastas vêm de <code className="font-mono text-white/60">src/lib/cases.ts</code>.
          Adicione o primeiro case lá e a pilha aparece aqui.
        </p>
      </div>
    );
  }

  return (
    <div className="relative">
      {/* Plano estático: sem gradiente nem listener que siga o cursor. */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-x-6 -inset-y-10 -z-10 rounded-[2rem] border border-white/[0.04] bg-background shadow-none sm:-inset-x-10"
      />
      <div
        aria-label="Cases selecionados"
        onKeyDown={handleKeyDown}
        className="[perspective-origin:50%_320px]"
        // A origem da perspectiva é fixa em px para não depender da altura do
        // palco, que muda conforme a pasta aberta.
        style={{ height: stageHeight, perspective: `${PERSPECTIVE}px` }}
      >
        <div
          className="relative h-full [transform-style:preserve-3d] max-md:[transform:none]"
          style={isDesktop ? { transform: `rotateX(${STAGE_ROTATE_X}deg)` } : undefined}
        >
          {cases.map((caseStudy, index) => {
            const isActive = index === activeIndex;

            return (
              <CaseFolder
                key={caseStudy.id}
                caseStudy={caseStudy}
                index={index}
                total={cases.length}
                isActive={isActive}
                isHovered={hoveredIndex === index}
                layout={layoutFor(index)}
                layoutTransition={layoutTransition}
                panelTransition={panelTransition}
                contentTransition={
                  prefersReducedMotion
                    ? { duration: 0.14, ease: "linear" }
                    : {
                        duration: isActive ? 0.62 : 0.34,
                        ease: SOFT_EASE,
                        delay: isActive ? 0.14 : 0,
                      }
                }
                onSelect={() =>
                  setActiveIndex((current) => (current === index ? NONE_OPEN : index))
                }
                onPointerEnter={() => setHoveredIndex(index)}
                onPointerLeave={() =>
                  setHoveredIndex((current) => (current === index ? null : current))
                }
                onFocus={() => {
                  setHoveredIndex(index);
                  setActiveIndex(index);
                }}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
