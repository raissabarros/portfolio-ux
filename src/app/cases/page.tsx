import { Suspense } from "react";
import type { Metadata } from "next";

import { Cases2Workbench } from "@/components/cases-2/cases-2-workbench";
import { caseStudies } from "@/data/cases";

export const metadata: Metadata = {
  title: "Cases",
  description:
    "Projetos selecionados com lista lateral e processo de UX — rolagem horizontal por etapa.",
};

function CasesFallback() {
  return (
    <div className="cases-2-shell bg-blueprint min-h-[60vh] animate-pulse opacity-40" aria-hidden />
  );
}

export default function CasesPage() {
  return (
    <div className="relative left-1/2 w-screen max-w-[100vw] -translate-x-1/2">
      <Suspense fallback={<CasesFallback />}>
        <Cases2Workbench cases={caseStudies} />
      </Suspense>
    </div>
  );
}