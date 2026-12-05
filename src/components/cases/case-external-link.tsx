import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { getCaseLinkLabel, isExternalCaseHref } from "@/lib/case-links";
import type { CaseStudy } from "@/lib/cases";
import { cn } from "@/lib/utils";

type CaseExternalLinkProps = {
  caseStudy: CaseStudy;
  className?: string;
};

export function CaseExternalLink({ caseStudy, className }: CaseExternalLinkProps) {
  if (!isExternalCaseHref(caseStudy.href)) return null;

  return (
    <div className={cn("mt-7 border-t border-white/8 pt-5", className)}>
      <Button
        asChild
        variant="secondary"
        size="lg"
        className="h-11 w-full justify-between rounded-full border border-white/12 bg-white/8 px-5 text-white hover:bg-white/14 sm:w-auto sm:min-w-[min(100%,22rem)]"
      >
        <a href={caseStudy.href} target="_blank" rel="noopener noreferrer">
          {getCaseLinkLabel(caseStudy)}
          <ArrowUpRight className="size-4" aria-hidden />
        </a>
      </Button>
    </div>
  );
}