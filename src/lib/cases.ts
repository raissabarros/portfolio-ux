import { caseStudies, type CaseStudy, type CaseStatus } from "@/data/cases";

const STATUS_ORDER: Record<CaseStatus, number> = {
  shipped: 0,
  "in-progress": 1,
  concept: 2,
};

/** Featured first, then by year descending, then by status. */
export function getCaseStudies(): CaseStudy[] {
  return [...caseStudies].sort((a, b) => {
    if (Boolean(a.featured) !== Boolean(b.featured)) {
      return a.featured ? -1 : 1;
    }
    if (a.year !== b.year) return b.year - a.year;
    return STATUS_ORDER[a.status] - STATUS_ORDER[b.status];
  });
}

export function countCases(): number {
  return caseStudies.length;
}

export function accentVar(accent: CaseStudy["accent"]): string {
  return `var(--glow-${accent})`;
}

export const STATUS_LABEL: Record<CaseStatus, string> = {
  shipped: "Shipped",
  "in-progress": "In progress",
  concept: "Concept",
};
