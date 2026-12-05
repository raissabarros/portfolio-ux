/**
 * Re-exports case study data and small helpers. Components import types from
 * here; the editable source of truth lives in `src/data/cases.ts`.
 */
export {
  caseStudies,
  type CaseMetric,
  type CaseStudy,
  type CaseStudyImage,
  type UxProcessStep,
} from "@/data/cases";

import { caseStudies } from "@/data/cases";

export function countCases(): number {
  return caseStudies.length;
}
