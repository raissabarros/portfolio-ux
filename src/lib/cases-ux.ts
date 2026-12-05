import type { CaseStudy, UxProcessStep } from "@/data/cases";

const PROCESS_RAIL = [
  "Discovery",
  "Research",
  "Define",
  "Ideate",
  "Prototype",
  "Test",
  "Deliver",
] as const;

export function getProcessRailLabels(): readonly string[] {
  return PROCESS_RAIL;
}

/** Faixa do `/cases`: usa títulos do `uxProcess` do case quando existir. */
export function getProcessRailForCase(caseStudy: CaseStudy): readonly string[] {
  const steps = getUxProcessForCase(caseStudy);
  if (steps.length > 0) {
    return steps.map((step) => step.title);
  }
  return PROCESS_RAIL;
}

/** Passos padrão quando o case ainda não tem `uxProcess` preenchido. */
export function getUxProcessForCase(caseStudy: CaseStudy): UxProcessStep[] {
  if (caseStudy.uxProcess && caseStudy.uxProcess.length > 0) {
    return caseStudy.uxProcess;
  }

  const serviceHint =
    caseStudy.services.length > 0 ? caseStudy.services.slice(0, 2).join(", ") : caseStudy.role;

  return [
    {
      title: "Discovery",
      items: [
        `Contexto: ${caseStudy.client} (${caseStudy.year})`,
        "Alinhamento de objetivo e restrições com stakeholders",
        `Escopo inicial: ${caseStudy.summary.slice(0, 120)}…`,
      ],
    },
    {
      title: "Research",
      items: [
        "Entrevistas e observação do fluxo atual",
        "Mapeamento de dores e oportunidades",
        serviceHint ? `Foco: ${serviceHint}` : "Síntese de achados para o time",
      ].filter(Boolean) as string[],
    },
    {
      title: "Define",
      items: [
        "Personas e jornadas principais",
        "Critérios de sucesso e métricas",
        "Princípios de experiência para o produto",
      ],
    },
    {
      title: "Ideate",
      items: [
        "Exploração de fluxos e hierarquia",
        "Workshops e validação rápida de conceito",
        "Decisões de IA e copy antes do protótipo",
      ],
    },
    {
      title: "Prototype",
      items: [
        "Protótipo navegável para cenários-chave",
        "Handoff incremental com engenharia",
        "Refino visual alinhado ao design system",
      ],
    },
    {
      title: "Test",
      items: [
        "Testes de usabilidade e ajustes",
        caseStudy.metrics[0]
          ? `Métrica acompanhada: ${caseStudy.metrics[0].label} (${caseStudy.metrics[0].value})`
          : "Validação com usuários reais",
        "Iteração até critérios de aceite",
      ],
    },
    {
      title: "Deliver",
      items: [
        "Entrega com documentação e requisitos",
        "Plano de rollout e suporte ao time",
        "Aprendizados documentados para próximos ciclos",
      ],
    },
  ];
}

export function getCaseListSubtitle(caseStudy: CaseStudy): string {
  if (caseStudy.listSubtitle) return caseStudy.listSubtitle;
  return `${caseStudy.year} · ${caseStudy.role}`;
}