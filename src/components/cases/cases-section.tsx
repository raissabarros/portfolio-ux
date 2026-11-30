"use client";

import { useSearchParams } from "next/navigation";

import { CaseFolderStack } from "@/components/cases/case-folder-stack";
import type { CaseStudy } from "@/lib/cases";

type CasesSectionProps = {
  cases: CaseStudy[];
};

/**
 * Liga a pilha de pastas à URL: `/cases?case=trilha` abre aquele case direto.
 * É assim que os marcos da timeline conseguem apontar para um case específico.
 */
export function CasesSection({ cases }: CasesSectionProps) {
  const searchParams = useSearchParams();
  const requested = searchParams.get("case");
  const index = cases.findIndex((item) => item.id === requested);

  return <CaseFolderStack cases={cases} defaultIndex={index === -1 ? 0 : index} />;
}
