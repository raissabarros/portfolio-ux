"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FolderOpen } from "lucide-react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type Transition,
} from "motion/react";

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
/** Quanto a pilha abaixo da pasta sob o cursor desce, revelando mais dela. */
const HOVER_REVEAL = 36;
/** Quanto a pasta sob o cursor escorrega para o lado, como puxada da gaveta. */
const HOVER_SLIDE = 10;

const SOFT_EASE = [0.16, 1, 0.3, 1] as const;

const CURSOR_SPRING = { stiffness: 45, damping: 16, mass: 0.7 } as const;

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

  const stageRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const geometry = isDesktop ? DESKTOP_GEOMETRY : MOBILE_GEOMETRY;

  useEffect(() => {
    const query = window.matchMedia("(min-width: 768px)");
    const sync = () => setIsDesktop(query.matches);

    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  // Posição do cursor normalizada em -0.5..0.5 dentro do palco.
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  // Posição em px para o brilho que segue o cursor.
  const glowX = useMotionValue(0);
  const glowY = useMotionValue(0);

  const smoothX = useSpring(pointerX, CURSOR_SPRING);
  const smoothY = useSpring(pointerY, CURSOR_SPRING);
  const smoothGlowX = useSpring(glowX, { stiffness: 28, damping: 14, mass: 0.9 });
  const smoothGlowY = useSpring(glowY, { stiffness: 28, damping: 14, mass: 0.9 });

  // A pilha inteira se inclina de leve seguindo o cursor, partindo de um
  // rotateX positivo que dá a sensação de olhar a gaveta de cima.
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [9.5, -9.5]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [-1, 11]);
  const glow = useMotionTemplate`radial-gradient(420px circle at ${smoothGlowX}px ${smoothGlowY}px, oklch(0.8 0.08 264 / 0.18), transparent 72%)`;

  // Só o acompanhamento do cursor é desligado: a inclinação de repouso fica,
  // porque é estática e precisa sair igual do servidor e do cliente.
  const trackCursor = isDesktop && !prefersReducedMotion;

  const handlePointerMove = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      const stage = stageRef.current;
      if (!stage) return;

      const rect = stage.getBoundingClientRect();
      pointerX.set(clamp((event.clientX - rect.left) / rect.width - 0.5, -0.5, 0.5));
      pointerY.set(clamp((event.clientY - rect.top) / rect.height - 0.5, -0.5, 0.5));
      glowX.set(event.clientX - rect.left);
      glowY.set(event.clientY - rect.top);
    },
    [glowX, glowY, pointerX, pointerY],
  );

  const handlePointerLeave = useCallback(() => {
    pointerX.set(0);
    pointerY.set(0);
    setHoveredIndex(null);
  }, [pointerX, pointerY]);

  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLDivElement>) => {
      const step = event.key === "ArrowDown" || event.key === "ArrowRight" ? 1 : event.key === "ArrowUp" || event.key === "ArrowLeft" ? -1 : 0;
      if (step === 0) return;

      event.preventDefault();
      setActiveIndex((current) => clamp(current + step, 0, cases.length - 1));
    },
    [cases.length],
  );

  const transition = useMemo<Transition>(
    () =>
      prefersReducedMotion
        ? { duration: 0.16, ease: "linear" }
        : { duration: 0.82, ease: SOFT_EASE },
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

  const openShift = shiftBelow(activeIndex);

  // A altura do palco é o pior caso entre todas as pastas abertas, para que
  // trocar de pasta não empurre o resto da página para cima e para baixo.
  const lastIndex = cases.length - 1;
  const stageHeight =
    Math.max(
      0,
      ...cases.map((_, active) => {
        const y = lastIndex * geometry.stride + (lastIndex > active ? shiftBelow(active) : 0);
        const panel = lastIndex === active ? geometry.openPanel : closedPanel;
        return project(y + geometry.tabHeight + panel, depthOf(lastIndex, active));
      }),
    ) +
    HOVER_REVEAL +
    8;

  const layoutFor = (index: number): FolderLayout => {
    const isActive = index === activeIndex;
    const isHovered = hoveredIndex === index && !isActive;
    const distance = Math.abs(index - activeIndex);

    let y = index * geometry.stride;
    if (index > activeIndex) y += openShift;
    // O respiro abaixo da pasta sob o cursor é o que mais comunica o destaque,
    // já que o lift em Z é pequeno. Passar o mouse na pasta já aberta não move
    // nada: ela não tem mais o que revelar.
    const revealing =
      hoveredIndex !== null && hoveredIndex !== activeIndex && !prefersReducedMotion;
    if (revealing && index > hoveredIndex!) y += HOVER_REVEAL;

    return {
      y,
      x: isHovered && !prefersReducedMotion ? HOVER_SLIDE : 0,
      z: depthOf(index, activeIndex) + (isHovered && !prefersReducedMotion ? HOVER_LIFT : 0),
      rotateX: isActive ? 0 : isHovered ? 0.8 : 2.2,
      scale: isActive ? 1 : 1 - clamp(distance, 0, 4) * 0.004,
      brightness: isActive ? 1 : isHovered ? 1 : 0.9,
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
    <div
      className="relative"
      onPointerMove={trackCursor ? handlePointerMove : undefined}
      onPointerLeave={handlePointerLeave}
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -inset-x-16 -inset-y-12 hidden md:block"
        style={{ background: glow }}
      />

      <div
        ref={stageRef}
        aria-label="Cases selecionados"
        onKeyDown={handleKeyDown}
        className="[perspective-origin:50%_320px]"
        // A origem da perspectiva é fixa em px para não depender da altura do
        // palco, que muda conforme a pasta aberta.
        style={{ height: stageHeight, perspective: `${PERSPECTIVE}px` }}
      >
        <motion.div
          className="relative h-full [transform-style:preserve-3d]"
          // `isDesktop` pode condicionar o que é renderizado porque começa como
          // `true` nos dois lados e só muda depois da hidratação, num efeito.
          // `prefersReducedMotion` não pode: o cliente já a conhece no primeiro
          // render e o servidor nunca.
          style={isDesktop ? { rotateX, rotateY } : undefined}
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
                transition={transition}
                contentTransition={
                  prefersReducedMotion
                    ? { duration: 0.14, ease: "linear" }
                    : {
                        duration: isActive ? 0.62 : 0.34,
                        ease: SOFT_EASE,
                        delay: isActive ? 0.14 : 0,
                      }
                }
                onSelect={() => setActiveIndex(index)}
                onPointerEnter={() => setHoveredIndex(index)}
                onFocus={() => {
                  setHoveredIndex(index);
                  setActiveIndex(index);
                }}
              />
            );
          })}
        </motion.div>
      </div>
    </div>
  );
}
