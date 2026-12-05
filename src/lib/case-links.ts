import type { CaseStudy } from "@/data/cases";

export function isExternalCaseHref(href: string): boolean {
  return /^https?:\/\//i.test(href);
}

export function getCaseLinkLabel(caseStudy: CaseStudy): string {
  if (caseStudy.linkLabel) return caseStudy.linkLabel;
  return isExternalCaseHref(caseStudy.href) ? "Abrir link externo" : "Ver o case completo";
}