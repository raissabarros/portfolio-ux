/**
 * Selected case studies for the 3D folder stack on /cases.
 *
 * ⚠️ PLACEHOLDER CONTENT — replace with the real projects. Accents and artwork
 * gradients are per-case and do not change the site-wide colour tokens.
 */

export type CaseMetric = {
  label: string;
  value: string;
};

export type CaseStudy = {
  id: string;
  /** Rótulo curto exibido na aba da pasta. */
  tabLabel: string;
  folderName: string;
  title: string;
  client: string;
  year: string;
  role: string;
  summary: string;
  /** Contexto e ação curtos; quando `outcomes` existe, o painel prioriza estes blocos. */
  context?: string;
  action?: string;
  /** Resultados em destaque (lista no painel aberto). */
  outcomes?: string[];
  services: string[];
  metrics: CaseMetric[];
  /** Cor de destaque da pasta, em oklch. */
  accent: string;
  /** Gradiente da miniatura abstrata do case. */
  artwork: string;
  /** Imagem em `/public` exibida à direita do texto no painel aberto. */
  flowDiagram?: {
    src: string;
    alt: string;
  };
  /** Substitui o CTA “Ver o case completo” quando presente. */
  highlightTags?: string[];
  href: string;
};

export const caseStudies: CaseStudy[] = [
  {
    id: "gestao-documental",
    tabLabel: "gestao-docs",
    folderName: "01_gestao-documental",
    title: "Do Teams para um status que o solicitante enxerga",
    client: "Instituição financeira",
    year: "2025",
    role: "Product Designer",
    summary:
      "Pedidos de gestão documental chegavam pelo Teams e continuavam em planilha: sem etapa clara, sem prazo na tela e sem saber quem aprova o quê.",
    context:
      "Demandas internas de gestão documental viviam no Teams e em Excel. Quem pedia não via etapa, prazo nem quem aprovava.",
    action:
      "Liderei discovery e protótipo com duas visões — solicitante e quem acolhe/desenvolve — e testei com cerca de quinze pessoas em rodadas até a jornada de criar, acompanhar e homologar ficar legível.",
    outcomes: [
      "Processo formal, com registro em base de dados",
      "Mais segurança no tratamento da informação",
      "Fluxo transparente: status e responsáveis na tela",
      "Prazos claros para quem pede e quem executa",
      "Menos tempo até concluir cada demanda",
      "Homologação e aprovação registradas no sistema",
    ],
    services: [],
    highlightTags: [
      "Protótipo",
      "Teste de usabilidade",
      "Jornada do usuário",
      "Blueprint",
      "Requisitos",
    ],
    metrics: [{ label: "Testes de usabilidade", value: "~15 pessoas" }],
    flowDiagram: {
      src: "/cases/gestao-documental-fluxo.jpg",
      alt: "Mapa do fluxo (detalhes omitidos por confidencialidade)",
    },
    accent: "oklch(0.72 0.12 168)",
    artwork:
      "radial-gradient(120% 120% at 20% 10%, oklch(0.78 0.11 182) 0%, transparent 58%), radial-gradient(95% 95% at 85% 75%, oklch(0.48 0.14 248) 0%, transparent 62%), linear-gradient(145deg, oklch(0.30 0.06 200), oklch(0.17 0.04 258))",
    href: "#case-gestao-documental",
  },
  {
    id: "nuvem",
    tabLabel: "nuvem-contabil",
    folderName: "02_nuvem-contabil",
    title: "Um ERP contábil que parou de assustar quem abre a planilha",
    client: "Nuvem Contábil",
    year: "2025",
    role: "Product design & design system",
    summary:
      "Sete anos de features empilhadas tinham virado 41 variações de botão e quatro jeitos de fechar um modal. Mapeamos os fluxos que realmente pagam a conta, reescrevemos a hierarquia da tela de conciliação e entregamos um design system em Figma espelhado nos componentes React do time.",
    services: ["Pesquisa com usuários", "Arquitetura de informação", "Design system", "Handoff com o time de front"],
    metrics: [
      { label: "Tempo de conciliação", value: "-47%" },
      { label: "Tickets de suporte", value: "-33%" },
      { label: "Componentes no sistema", value: "86" },
    ],
    accent: "oklch(0.72 0.15 232)",
    artwork:
      "radial-gradient(110% 110% at 82% 18%, oklch(0.78 0.14 220) 0%, transparent 60%), radial-gradient(100% 100% at 12% 88%, oklch(0.5 0.16 268) 0%, transparent 62%), linear-gradient(145deg, oklch(0.32 0.07 248), oklch(0.18 0.04 252))",
    href: "#case-nuvem",
  },
  {
    id: "mirai",
    tabLabel: "campanha-mirai",
    folderName: "03_campanha-mirai",
    title: "Uma campanha de verão feita para ser cortada em 40 formatos",
    client: "Mirai Swimwear",
    year: "2025",
    role: "Direção de arte & motion",
    summary:
      "O briefing pedia uma campanha; o calendário pedia peça nova a cada dois dias. Desenhamos um sistema de composição em grade com máscaras reaproveitáveis, gravamos um único dia de estúdio e montamos um kit de motion no After Effects que a equipe interna usou até o fim da temporada.",
    services: ["Conceito de campanha", "Direção de arte", "Motion design", "Kit de social"],
    metrics: [
      { label: "Peças entregues", value: "112" },
      { label: "Engajamento no lançamento", value: "+64%" },
      { label: "Dias de estúdio", value: "1" },
    ],
    accent: "oklch(0.74 0.17 348)",
    artwork:
      "radial-gradient(120% 120% at 24% 82%, oklch(0.8 0.16 344) 0%, transparent 58%), radial-gradient(95% 95% at 78% 16%, oklch(0.62 0.17 22) 0%, transparent 60%), linear-gradient(145deg, oklch(0.34 0.09 340), oklch(0.19 0.05 338))",
    href: "#case-mirai",
  },
  {
    id: "trilha",
    tabLabel: "trilha-livre",
    folderName: "04_trilha-livre-app",
    title: "Um app de trilha que funciona onde não existe sinal",
    client: "Trilha Livre",
    year: "2024",
    role: "UX/UI mobile",
    summary:
      "Quem usa o app está de luva, no sol, com 8% de bateria e sem rede. Redesenhamos a navegação para alvos grandes e alto contraste, tiramos o mapa da dependência de conexão e transformamos o registro de percurso em uma única ação que sobrevive ao app fechar no meio do caminho.",
    services: ["Pesquisa de campo", "UX mobile", "Design de interface", "Protótipo testável"],
    metrics: [
      { label: "Trilhas concluídas", value: "+52%" },
      { label: "Avaliação na loja", value: "4,8" },
      { label: "Consumo de bateria", value: "-29%" },
    ],
    accent: "oklch(0.75 0.15 152)",
    artwork:
      "radial-gradient(110% 110% at 16% 22%, oklch(0.82 0.15 150) 0%, transparent 58%), radial-gradient(100% 100% at 86% 84%, oklch(0.5 0.13 186) 0%, transparent 62%), linear-gradient(145deg, oklch(0.31 0.07 160), oklch(0.17 0.04 164))",
    href: "#case-trilha",
  },
  {
    id: "casa-bonita",
    tabLabel: "casa-bonita",
    folderName: "05_casa-bonita-store",
    title: "Uma loja de móveis que passou a vender pelo ambiente inteiro",
    client: "Casa Bonita",
    year: "2024",
    role: "E-commerce & CRO",
    summary:
      "O catálogo tratava cada peça como item solto, e o carrinho médio mostrava isso. Reorganizamos a navegação por ambiente, criamos páginas de coleção que funcionam como referência de decoração e reduzimos o checkout para duas telas com frete calculado antes do cadastro.",
    services: ["Arquitetura de e-commerce", "UI de produto", "Otimização de checkout", "Testes A/B"],
    metrics: [
      { label: "Ticket médio", value: "+27%" },
      { label: "Conversão no checkout", value: "+19%" },
      { label: "Abandono de carrinho", value: "-24%" },
    ],
    accent: "oklch(0.76 0.13 108)",
    artwork:
      "radial-gradient(115% 115% at 80% 24%, oklch(0.84 0.13 104) 0%, transparent 58%), radial-gradient(100% 100% at 14% 82%, oklch(0.55 0.12 76) 0%, transparent 62%), linear-gradient(145deg, oklch(0.33 0.06 96), oklch(0.18 0.03 92))",
    href: "#case-casa-bonita",
  },
];
