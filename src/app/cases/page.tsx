import { Suspense } from "react";
import type { Metadata } from "next";
import { MousePointer2 } from "lucide-react";

import { CasesSection } from "@/components/cases/cases-section";
import { caseStudies } from "@/data/cases";

export const metadata: Metadata = {
  title: "Cases",
  description:
    "Projetos selecionados numa pilha 3D de pastas: contexto, decisões e o que mudou depois de subir.",
};

function StackSkeleton() {
  return (
    <div className="space-y-3" aria-hidden>
      <div className="h-[460px] w-full animate-pulse rounded-[22px] bg-white/[0.04]" />
      {[0, 1, 2, 3].map((index) => (
        <div
          key={index}
          className="h-[88px] w-full animate-pulse rounded-[22px] bg-white/[0.04]"
        />
      ))}
    </div>
  );
}

export default function CasesPage() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-24 sm:px-8 sm:py-32">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex max-w-2xl flex-col gap-4">
          <span className="label-mono text-gradient-accent">Cases selecionados</span>
          <h1 className="text-4xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-5xl">
            Cinco pastas, cinco projetos que saíram do rascunho.
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-muted-foreground">
            Cada case mora numa pasta da pilha. Abra a aba que te interessa e o
            conteúdo vem para a frente: contexto, o que foi decidido e o que mudou
            depois que subiu. O conteúdo vem de{" "}
            <code className="font-mono text-xs">src/data/cases.ts</code>.
          </p>
        </div>
        <p className="label-mono flex items-center gap-2 text-muted-foreground">
          <MousePointer2 className="size-3.5" aria-hidden />
          <span className="hidden sm:inline">Setas do teclado para navegar</span>
          <span className="sm:hidden">Toque numa aba para abrir</span>
        </p>
      </header>

      <div
        aria-labelledby="cases-stack"
        className="relative isolate mt-16 sm:mt-20"
      >
        <h2 id="cases-stack" className="sr-only">
          Pilha de pastas com os cases
        </h2>
        <Suspense fallback={<StackSkeleton />}>
          <CasesSection cases={caseStudies} />
        </Suspense>
      </div>
    </section>
  );
}
