"use client";

import type { UxProcessStep } from "@/data/cases";

type CaseProcessScrollProps = {
  steps: UxProcessStep[];
};

export function CaseProcessScroll({ steps }: CaseProcessScrollProps) {
  return (
    <div className="relative mt-6">
      <div className="cases-2-process-scroll-wrap">
        <div
          className="cases-2-process-scroll flex gap-4 overflow-x-auto overscroll-x-contain pb-5 pt-2 sm:gap-5"
          tabIndex={0}
          aria-label="Etapas do processo de UX — role horizontalmente"
        >
          {steps.map((step, index) => (
            <div
              key={`${step.title}-${index}`}
              className="cases-2-process-step snap-start shrink-0 basis-[min(88vw,300px)] sm:basis-[272px]"
            >
              <span className="label-mono mb-3 inline-flex size-8 items-center justify-center rounded-full text-[0.65rem] font-semibold">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="text-base font-semibold tracking-tight">{step.title}</h3>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
                {step.items.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="text-[var(--cases-2-accent)]" aria-hidden>
                      •
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <p className="label-mono mt-1 text-center text-muted-foreground/60 sm:text-right">
        role para ver o processo completo →
      </p>
    </div>
  );
}