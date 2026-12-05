/**
 * Cases selecionados — conteúdo alinhado ao CV (PT).
 */

export type CaseMetric = {
  label: string;
  value: string;
};

export type UxProcessStep = {
  title: string;
  items: string[];
};

export type CaseStudyImage = {
  src: string;
  alt: string;
};

export type CaseStudy = {
  id: string;
  tabLabel: string;
  folderName: string;
  title: string;
  client: string;
  year: string;
  role: string;
  summary: string;
  context?: string;
  action?: string;
  outcomes?: string[];
  services: string[];
  metrics: CaseMetric[];
  accent: string;
  artwork: string;
  flowDiagram?: {
    src: string;
    alt: string;
  };
  /** Telas, fluxos ou fotos em `/public/cases/…`. */
  gallery?: CaseStudyImage[];
  highlightTags?: string[];
  listSubtitle?: string;
  uxProcess?: UxProcessStep[];
  href: string;
  /** Rótulo do botão quando `href` é URL externa. */
  linkLabel?: string;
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
      "Pedidos de gestão documental chegavam pelo Teams e continuavam em planilha: sem etapa clara, sem prazo na tela e sem saber quem aprova o quê. O acolhimento até funcionava — mas cada um carregava o fluxo na cabeça.",
    context:
      "O acolhimento de demandas internas de gestão documental era informal, via Teams; prazos, aprovações e status viviam em planilhas Excel. O solicitante não entendia onde a demanda estava, quem decidia nem os prazos. Surge a necessidade de um sistema formal e organizado, com um lugar único de verdade.",
    action:
      "Liderei o discovery, mapeei o fluxo real em etapas, status e caminhos alternativos e detalhei requisitos e comportamentos. Prototipei a solução com perfis distintos de solicitante e de quem acolhe ou desenvolve — criar demanda, acompanhar e homologar com transparência. Cerca de quinze pessoas participaram de testes de usabilidade em rodadas sucessivas, com iterações até a jornada ficar evidente sem treinamento.",
    outcomes: [
      "Processo formal, com registro em base de dados",
      "Mais segurança no tratamento da informação",
      "Fluxo transparente: status e responsáveis na tela",
      "Prazos claros para quem pede e quem executa",
      "Menos tempo até concluir cada demanda",
      "Homologação e aprovação registradas no sistema",
    ],
    services: [
      "Discovery e mapeamento de fluxo",
      "Protótipo multiperfil",
      "Testes de usabilidade",
      "Requisitos e handoff",
    ],
    highlightTags: [
      "Protótipo",
      "Teste de usabilidade",
      "Jornada do usuário",
      "Blueprint",
      "Requisitos",
    ],
    metrics: [{ label: "Testes de usabilidade", value: "~15 pessoas" }],
    listSubtitle: "Fintech · Sistema interno",
    uxProcess: [
      {
        title: "Discovery",
        items: [
          "Workshops com stakeholders do processo documental",
          "Mapeamento do acolhimento informal no Teams",
          "Levantamento do que vivia só em planilhas Excel",
        ],
      },
      {
        title: "Research",
        items: [
          "Entrevistas com solicitantes e com quem acolhe/desenvolve",
          "Dores: prazos, aprovações e status invisíveis para quem pede",
          "Entendimento de quem aprova o quê em cada etapa",
        ],
      },
      {
        title: "Define",
        items: [
          "Fluxo real desenhado: etapas, status e caminhos alternativos",
          "Dois perfis: quem abre a demanda vs. quem executa",
          "Requisitos de sistema formal e organizado",
        ],
      },
      {
        title: "Ideate",
        items: [
          "Solução transparente: criar, acompanhar e homologar",
          "Comportamentos e regras traduzidos para a interface",
          "Alinhamento com o time antes da alta fidelidade",
        ],
      },
      {
        title: "Prototype",
        items: [
          "Protótipo com visões de solicitante e de operação",
          "Cenários ponta a ponta da demanda documental",
          "Design system e handoff para desenvolvimento",
        ],
      },
      {
        title: "Test",
        items: [
          "Cerca de quinze pessoas em testes de usabilidade",
          "Rodadas sucessivas com iteração entre uma e outra",
          "Validação até criar, acompanhar e homologar ficarem claros",
        ],
      },
      {
        title: "Deliver",
        items: [
          "Sistema único com histórico em base de dados",
          "Prazos visíveis e conclusão mais rápida",
          "Homologação e aprovação registradas no produto",
        ],
      },
    ],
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
    id: "assinatura-digital",
    tabLabel: "assinatura",
    folderName: "02_assinatura-digital",
    title: "Serviço interno de assinatura digital com rastreio claro",
    client: "Instituição financeira",
    year: "2023–2025",
    role: "UX/UI & Product Designer",
    summary:
      "No mesmo contexto de projetos internos, o serviço de assinatura digital precisava de fluxos confiáveis, linguagem acessível e protótipos alinhados ao design system — com validação por usuários internos.",
    context:
      "Assinaturas e etapas legais exigem clareza e auditoria; o desafio era tornar o processo legível sem sobrecarregar quem só precisa concluir uma tarefa.",
    action:
      "Apliquei Design Thinking e Scrum, protótipos de alta fidelidade no Figma e handoff de acessibilidade para orientar o desenvolvimento.",
    outcomes: [
      "Fluxo de assinatura com estados e responsáveis explícitos",
      "Componentes reutilizáveis do design system",
      "Validação com usuários internos antes do build",
    ],
    services: ["Design System", "Protótipo", "Acessibilidade", "Scrum", "Validação"],
    metrics: [{ label: "Contexto", value: "Projeto interno" }],
    listSubtitle: "Fintech · Assinatura digital",
    highlightTags: ["Design system", "Alta fidelidade", "Acessibilidade", "Scrum"],
    accent: "oklch(0.7 0.14 248)",
    artwork:
      "radial-gradient(110% 110% at 75% 20%, oklch(0.72 0.16 242) 0%, transparent 58%), radial-gradient(90% 90% at 10% 90%, oklch(0.5 0.12 280) 0%, transparent 62%), linear-gradient(145deg, oklch(0.28 0.06 258), oklch(0.16 0.04 274))",
    href: "#case-assinatura-digital",
  },
  {
    id: "dell-gestao-apps",
    tabLabel: "dell-apps",
    folderName: "03_dell-gestao-apps",
    title: "Autogestão de aplicações para colaboradores globais",
    client: "Dell Technologies",
    year: "2021–2023",
    role: "UX/UI & Product Designer",
    summary:
      "Projeto internacional para colaboradores ao redor do mundo, com foco em gestão de aplicações e sistemas, autogestão e alinhamento contínuo entre stakeholders, usuários e desenvolvedores.",
    context:
      "Escala global, múltiplos perfis e ritmo ágil: era preciso prototipar rápido e validar com usuários reais sem perder consistência.",
    action:
      "Coordenei alinhamentos, liderei protótipos em baixa e alta fidelidade e conduzi validações; reuniões diárias em inglês com times internacionais.",
    outcomes: [
      "Fluxos de autogestão testados com usuários",
      "Documentação e ritos ágeis integrados ao design",
      "Comunicação estável entre design, produto e engenharia",
    ],
    services: [
      "Design Thinking",
      "Scrum",
      "Protótipo",
      "Pesquisa com usuários",
      "Facilitação",
    ],
    metrics: [{ label: "Alcance", value: "Global" }],
    listSubtitle: "Enterprise · Gestão de apps",
    highlightTags: ["Figma", "FigJam", "Confluence", "Inglês"],
    accent: "oklch(0.72 0.15 232)",
    artwork:
      "radial-gradient(110% 110% at 82% 18%, oklch(0.78 0.14 220) 0%, transparent 60%), radial-gradient(100% 100% at 12% 88%, oklch(0.5 0.16 268) 0%, transparent 62%), linear-gradient(145deg, oklch(0.32 0.07 248), oklch(0.18 0.04 252))",
    href: "#case-dell-gestao-apps",
  },
  {
    id: "governo-ceara",
    tabLabel: "gov-ce",
    folderName: "04_governo-ceara",
    title: "Programa Mais Infância Ceará — comunicação digital e serviços na SPS",
    client: "Governo do Ceará · Secretaria da Proteção Social",
    year: "2020–2021",
    role: "UX/UI & Product Designer",
    summary:
      "Design de experiência para o ecossistema digital do Programa Mais Infância: política multisetorial para crianças de 0 a 5 anos nos 184 municípios, com pilares Nascer, Crescer, Aprender e Brincar.",
    context:
      "O Mais Infância combina obras, transferência de renda (Cartão Mais Infância), agentes sociais e ações intersetoriais para reduzir desigualdade e apoiar o desenvolvimento integral da criança — com visão de “desenvolver a criança para desenvolver a sociedade”. Era preciso traduzir essa complexidade em interfaces claras para cidadãos e equipes.",
    action:
      "Na SPS, conduzi investigação e Design Thinking, prototipagem em baixa e alta fidelidade, mediação com clientes e validação de design para serviços digitais ligados ao programa (incluindo presença no portal social Iris). Também criei ícones e avatares para dar consistência visual aos produtos.",
    outcomes: [
      "Interfaces validadas com stakeholders da proteção social e órgãos parceiros",
      "Biblioteca de ícones e avatares para produtos do programa",
      "Conteúdo e narrativa do PMI publicados no site do programa (livros e página interativa)",
      "Trabalho alinhado à missão: desenvolvimento infantil, bem-estar, inclusão familiar e engajamento da sociedade",
    ],
    services: [
      "Mais Infância",
      "Design Thinking",
      "Protótipo",
      "Ícones",
      "Validação",
    ],
    metrics: [
      { label: "Municípios", value: "184" },
      { label: "Público", value: "0–5 anos" },
      { label: "Período", value: "11 meses" },
    ],
    listSubtitle: "Programa Mais Infância · Setor público",
    highlightTags: ["Iris Social", "SPS", "Cartão Mais Infância", "Figma"],
    uxProcess: [
      {
        title: "Discovery",
        items: [
          "Entendimento do PMI: pilares, objetivos e público 0–5 anos em todo o Ceará",
          "Mapeamento de stakeholders (SPS, municípios, famílias, agentes sociais)",
          "Conteúdo oficial e livros digitais como base da narrativa",
        ],
      },
      {
        title: "Research",
        items: [
          "Investigação de problemas com Design Thinking",
          "Referências de serviços públicos digitais e acessibilidade",
          "Alinhamento com frentes do programa (Cartão, equipamentos, Mais Nutrição)",
        ],
      },
      {
        title: "Define",
        items: [
          "Arquitetura de informação para explicar o programa sem sobrecarga",
          "Tom visual institucional com apelo humano (infância e família)",
          "Critérios de validação com clientes internos",
        ],
      },
      {
        title: "Ideate",
        items: [
          "Exploração de fluxos e telas em Figma",
          "Ícones e avatares para unificar produtos digitais",
          "Variações para portal social e materiais de divulgação",
        ],
      },
      {
        title: "Prototype",
        items: [
          "Protótipos de baixa e alta fidelidade",
          "Cenários para famílias, servidores e gestão municipal",
          "Handoff com Jira para desenvolvimento",
        ],
      },
      {
        title: "Test",
        items: [
          "Ciclos de validação de design com stakeholders públicos",
          "Ajustes de clareza, hierarquia e microcopy",
          "Checagem de consistência da biblioteca visual",
        ],
      },
      {
        title: "Deliver",
        items: [
          "Interfaces aprovadas para serviços ligados ao Mais Infância",
          "Site do programa no Iris Social para consulta pública",
          "Documentação do processo do problema à entrega",
        ],
      },
    ],
    accent: "oklch(0.74 0.14 55)",
    artwork:
      "radial-gradient(115% 115% at 22% 18%, oklch(0.8 0.12 85) 0%, transparent 58%), radial-gradient(100% 100% at 88% 78%, oklch(0.52 0.1 45) 0%, transparent 62%), linear-gradient(145deg, oklch(0.32 0.05 70), oklch(0.18 0.03 80))",
    href: "https://spssocial.sps.ce.gov.br/programa-mais-infancia",
    linkLabel: "Site do Programa Mais Infância",
  },
  {
    id: "cesar-itau",
    tabLabel: "itaú-summer",
    folderName: "08_cesar-itau",
    title: "Itaú no CESAR Summer Job — do problema ao protótipo validado",
    client: "Itaú",
    year: "2020",
    role: "UX/UI Designer · Summer Job",
    summary:
      "Seis semanas no CESAR Summer Job com desafio real do Itaú: investigação do problema, prototipação em Adobe XD e testes de usabilidade para validar o conceito antes de qualquer build.",
    context:
      "O programa conecta estudantes a patrocinadores com problemas reais. O Itaú trouxe um desafio de inovação; o time precisava entregar proposta de solução, protótipo e validação dentro de prazo e orçamento de verão — com mentoria de UX, negócios e técnica.",
    action:
      "Conduzi investigação com Design Thinking, explorei alternativas de experiência, prototipei fluxos e interfaces no Adobe XD e rodei testes de usabilidade para ajustar o conceito com feedback concreto.",
    outcomes: [
      "Conceito de produto/serviço documentado e apresentado ao desafio Itaú",
      "Protótipo navegável validado em testes com usuários",
      "Processo completo publicado no Behance (CESAR Summer Job)",
    ],
    services: ["Design Thinking", "Protótipo", "Teste de usabilidade", "Adobe XD"],
    metrics: [
      { label: "Programa", value: "6 semanas" },
      { label: "Patrocinador", value: "Itaú" },
      { label: "Ano", value: "2020.1" },
    ],
    listSubtitle: "CESAR Summer Job · Fintech",
    highlightTags: ["Summer Job", "Itaú", "Protótipo", "Validação"],
    gallery: [
      {
        src: "/cases/cesar-itau/01-intro.png",
        alt: "CESAR Summer Job — capa e apresentação do case Itaú (Behance)",
      },
      {
        src: "/cases/cesar-itau/02-context.png",
        alt: "Contexto do programa e do patrocínio Itaú",
      },
      {
        src: "/cases/cesar-itau/03-desafio.png",
        alt: "Desafio proposto e escopo das seis semanas",
      },
      {
        src: "/cases/cesar-itau/04-processo.png",
        alt: "Processo de Design Thinking no Summer Job",
      },
      {
        src: "/cases/cesar-itau/05-pesquisa.png",
        alt: "Pesquisa e investigação do problema",
      },
      {
        src: "/cases/cesar-itau/06-ideacao.png",
        alt: "Ideação e definição da solução",
      },
      {
        src: "/cases/cesar-itau/07-prototipo.png",
        alt: "Protótipo em Adobe XD — visão do fluxo",
      },
      {
        src: "/cases/cesar-itau/08-prototipo.gif",
        alt: "GIF do protótipo navegável no Adobe XD (Behance)",
      },
      {
        src: "/cases/cesar-itau/09-telas.png",
        alt: "Telas principais do protótipo validado",
      },
      {
        src: "/cases/cesar-itau/10-entrega.png",
        alt: "Entrega e encerramento do CESAR Summer Job",
      },
    ],
    uxProcess: [
      {
        title: "Discovery",
        items: [
          "Briefing do desafio Itaú e expectativas do patrocinador",
          "Entendimento do contexto de inovação aberta do Summer Job",
          "Definição de escopo para seis semanas",
        ],
      },
      {
        title: "Research",
        items: [
          "Investigação do problema com Design Thinking",
          "Referências de experiências financeiras e digitais",
          "Síntese de oportunidades para o público do desafio",
        ],
      },
      {
        title: "Define",
        items: [
          "Hipóteses de solução alinhadas ao problema Itaú",
          "Fluxos principais e critérios de sucesso",
          "Priorização para caber no tempo do programa",
        ],
      },
      {
        title: "Ideate",
        items: [
          "Exploração de interfaces e jornadas no Adobe XD",
          "Feedback dos mentores CESAR (UX, negócio, técnica)",
          "Iteração rápida entre alternativas",
        ],
      },
      {
        title: "Prototype",
        items: [
          "Protótipo de média/alta fidelidade navegável",
          "Cenários para demonstração ao patrocinador",
          "Ajustes visuais e de microcopy",
        ],
      },
      {
        title: "Test",
        items: [
          "Testes de usabilidade com usuários",
          "Correções a partir do feedback observado",
          "Validação do conceito antes do encerramento",
        ],
      },
      {
        title: "Deliver",
        items: [
          "Apresentação final ao Itaú via programa CESAR",
          "Case documentado no Behance",
          "Aprendizados de experimentação em fintech",
        ],
      },
    ],
    accent: "oklch(0.72 0.17 145)",
    artwork:
      "radial-gradient(110% 110% at 22% 18%, oklch(0.78 0.14 155) 0%, transparent 58%), radial-gradient(100% 100% at 88% 75%, oklch(0.48 0.12 248) 0%, transparent 62%), linear-gradient(145deg, oklch(0.3 0.06 150), oklch(0.17 0.04 274))",
    href: "https://www.behance.net/gallery/100547199/CESAR-Summer-Job",
  },
  {
    id: "padimpet-ihc",
    tabLabel: "padimpet",
    folderName: "05_padimpet-ihc",
    title: "PadimPet — app, dispenser inteligente e apadrinhamento que fecha o ciclo",
    client: "PadimPet · IHC 2019",
    year: "2019",
    role: "Design Digital · UFC Quixadá",
    summary:
      "1º lugar na Competição de Design do IHC 2019. Uma solução que incentiva o apadrinhamento de animais, unindo aplicativo (abrigo e padrinho) e hardware que monitora o estoque de ração.",
    context:
      "Muita gente quer ajudar abrigos, mas não pode adotar. Os abrigos recebem doações, porém o controle do que entra, do estoque de ração e do vínculo com padrinhos ainda é manual — planilhas, mensagens e comprovantes espalhados.",
    action:
      "Seguimos o Processo de Design Digital Disruptivo (PD3) em sprints iterativas: pesquisa com mais de 90 pessoas em todo o Brasil e 6 abrigos, personas e cenários, app em duas vertentes e dispenser com sensores para armazenar, liberar ração e sinalizar nível baixo. Protótipo físico instalado no campus da UFC Quixadá como prova de conceito.",
    outcomes: [
      "1º lugar na Competição de Design do IHC 2019 (XVIII Simpósio)",
      "Pesquisa com 91 respostas no público geral e dados de 6 abrigos",
      "Interação abrigo ↔ padrinho com acompanhamento do animal apadrinhado",
      "Dispenser inteligente validado em uso real no campus",
      "Menção honrosa UFC Campus Quixadá por representação no evento",
    ],
    services: [
      "PD3",
      "Pesquisa com usuários",
      "App (abrigo e padrinho)",
      "Hardware embarcado",
      "Prova de conceito",
    ],
    metrics: [
      { label: "Pesquisa (público)", value: "91 respostas" },
      { label: "Abrigos", value: "6" },
      { label: "Competição IHC", value: "1º lugar" },
    ],
    gallery: [
      {
        src: "/cases/padimpet/01.jpg",
        alt: "PadimPet — telas do app e visão geral do projeto (Behance)",
      },
    ],
    listSubtitle: "Competição de Design · IHC 2019",
    highlightTags: ["PD3", "Pesquisa", "Dispenser inteligente", "IHC 2019"],
    uxProcess: [
      {
        title: "Discovery",
        items: [
          "Sprint 1 — Definição do problema (PD3)",
          "Apadrinhamento como ponte entre quem quer ajudar e quem não pode adotar",
          "Hipótese: tecnologia ligando abrigo, padrinho e estoque de ração",
        ],
      },
      {
        title: "Research",
        items: [
          "Sprint 2 — Análise de contexto",
          "Questionário com 91 respostas de pessoas em todo o Brasil",
          "Formulário com 6 abrigos: doações, padrinhos e rotina de alimentação",
        ],
      },
      {
        title: "Define",
        items: [
          "Personas e cenários de uso sintetizados",
          "Modelo conceitual: duas vertentes do app (abrigo e padrinhos)",
          "Requisitos do dispenser e comunicação app ↔ hardware",
        ],
      },
      {
        title: "Ideate",
        items: [
          "Identidade visual, funcionalidades e navegação",
          "Arquitetura do dispenser, sensores e liberação de alimento",
          "Alternativas avaliadas conforme adoção tecnológica dos abrigos",
        ],
      },
      {
        title: "Prototype",
        items: [
          "Protótipo do dispenser construído e instalado na UFC Quixadá",
          "Prova de conceito com animais da área de convivência do campus",
          "Telas do app em nível de projeto detalhado",
        ],
      },
      {
        title: "Test",
        items: [
          "Avaliação qualitativa e quantitativa das pesquisas",
          "Comportamento do dispenser em campo como validação de viabilidade",
          "Iteração análise–síntese–avaliação a cada sprint do PD3",
        ],
      },
      {
        title: "Deliver",
        items: [
          "1º lugar na Competição de Design do IHC 2019",
          "Artigo nos anais estendidos do simpósio",
          "Case publicado no Behance com o processo visual completo",
        ],
      },
    ],
    accent: "oklch(0.75 0.15 152)",
    artwork:
      "radial-gradient(110% 110% at 16% 22%, oklch(0.82 0.15 150) 0%, transparent 58%), radial-gradient(100% 100% at 86% 84%, oklch(0.5 0.13 186) 0%, transparent 62%), linear-gradient(145deg, oklch(0.31 0.07 160), oklch(0.17 0.04 164))",
    href: "https://www.behance.net/gallery/96785393/PadimPet",
  },
  {
    id: "progster-ihc",
    tabLabel: "progster",
    folderName: "06_progster-ihc",
    title: "Progster — lógica de programação no tabuleiro e no tablet",
    client: "Progster · IHC 2017",
    year: "2017",
    role: "Design Digital · UFC Quixadá",
    summary:
      "1º lugar no IHC 2017: brinquedo que ensina lógica de programação para crianças de 7 a 9 anos — tabuleiro com peças físicas, Bluetooth e app lúdico no tablet.",
    context:
      "A competição pedia tecnologia para aprendizagem infantil. Precisávamos entender crianças, educadores e o tema antes de propor qualquer forma — começando pela análise do problema e do público.",
    action:
      "Em equipe na UFC Quixadá, rodamos o processo em análise, síntese e avaliação: investigamos referências e campo, sintetizamos o Progster (peças no tabuleiro → comandos via Bluetooth → cenário no app) e validamos interação, visual e adequação ao júri do IHC.",
    outcomes: [
      "1º lugar na Competição de Design do XVI Simpósio IHC (Joinville, 2017)",
      "Destaque em criatividade, interação, visual e adequação ao público 7–9 anos",
      "Menções honrosas adicionais à UFC na mesma edição da competição",
      "Base para evoluções do produto (jogo digital e versões com menor custo)",
    ],
    services: ["Análise", "Síntese", "Avaliação", "IHC 2017"],
    metrics: [
      { label: "Público-alvo", value: "7–9 anos" },
      { label: "Competição IHC", value: "1º lugar" },
      { label: "Conexão", value: "Bluetooth" },
    ],
    gallery: [
      {
        src: "/cases/progster/01.gif",
        alt: "Progster — tabuleiro eletrônico e interface no tablet (Behance)",
      },
    ],
    listSubtitle: "Competição de Design · IHC 2017",
    highlightTags: ["Pensamento computacional", "Tabuleiro eletrônico", "Multimodal", "IHC 2017"],
    uxProcess: [
      {
        title: "Análise",
        items: [
          "Tema IHC 2017: inovação para educação infantil e fundamental",
          "Pesquisa bibliográfica e de campo com crianças e educadores",
          "Entendimento do desafio: lógica de programação sem tela de código",
        ],
      },
      {
        title: "Síntese",
        items: [
          "Conceito multimodal: tabuleiro eletrônico + app no tablet/celular",
          "Peças físicas = instruções lógicas; Bluetooth leva o comando ao digital",
          "Design de interação, visual e protótipo do brinquedo e da interface lúdica",
        ],
      },
      {
        title: "Avaliação",
        items: [
          "Validação perante critérios do IHC (criatividade, interação, tema, público)",
          "Apresentação e defesa para júri acadêmico e da indústria em Joinville",
          "1º lugar na Competição de Design · case e anais do evento",
        ],
      },
    ],
    accent: "oklch(0.78 0.16 75)",
    artwork:
      "radial-gradient(110% 110% at 20% 15%, oklch(0.85 0.14 88) 0%, transparent 58%), radial-gradient(95% 95% at 85% 80%, oklch(0.55 0.14 250) 0%, transparent 62%), linear-gradient(145deg, oklch(0.34 0.08 85), oklch(0.2 0.05 268))",
    href: "https://www.behance.net/gallery/95910067/Progster",
  },
  {
    id: "galeria-atelie",
    tabLabel: "galeria-atelie",
    folderName: "07_galeria-atelie",
    title: "Galeria & Ateliê — e-commerce com IA, do zero ao deploy",
    client: "Projeto pessoal",
    year: "2026",
    role: "UI/UX · design + build com IA",
    summary:
      "E-commerce criado com IA, do zero ao deploy. Produto do workshop Creative Builders: experiência de galeria e ateliê com fluxo completo de loja, construído em abordagem AI-first.",
    context:
      "Projeto pessoal para explorar o ciclo inteiro com agentes e ferramentas atuais — do escopo de design à publicação — sem começar de um template pronto, documentando decisões de UI e de produto.",
    action:
      "Defini escopo e interface (galeria + ateliê), style guide e tokens no Figma, prototipação com Figma Make e implementação com Cursor (MCP Figma → código), front-end, integrações e deploy. Iteração contínua com IA em cada etapa do fluxo de e-commerce.",
    outcomes: [
      "Loja navegável publicada após o workshop",
      "Processo documentado no Behance (do conceito ao deploy)",
      "Experiência unindo vitrine de galeria e área de ateliê/produção",
      "Stack prática: Figma, Make, Cursor, GitHub e hospedagem em produção",
    ],
    services: [
      "Design Scope",
      "UI/UX",
      "Figma Make",
      "Cursor + MCP",
      "Deploy",
    ],
    metrics: [
      { label: "Origem", value: "Creative Builders" },
      { label: "Escopo", value: "Zero → deploy" },
      { label: "Publicação", value: "Jul 2026" },
    ],
    gallery: [
      {
        src: "/cases/galeria-atelie/01.png",
        alt: "Galeria & Ateliê — telas do e-commerce (Behance)",
      },
    ],
    listSubtitle: "Projeto pessoal · IA",
    highlightTags: ["E-commerce", "IA", "Figma Make", "Cursor", "Deploy"],
    uxProcess: [
      {
        title: "Discovery",
        items: [
          "Brief do projeto pessoal: galeria + ateliê como e-commerce",
          "Definição de escopo e páginas essenciais da loja",
          "Referências de vitrine, produto e checkout",
        ],
      },
      {
        title: "Research",
        items: [
          "Mapeamento de jornada: descobrir obra, detalhe, carrinho",
          "Benchmark de lojas artesanais e estúdios",
          "Requisitos de conteúdo para galeria vs. ateliê",
        ],
      },
      {
        title: "Define",
        items: [
          "Arquitetura de informação da loja",
          "Style guide e design tokens no Figma",
          "Tom visual alinhado a galeria e oficina criativa",
        ],
      },
      {
        title: "Ideate",
        items: [
          "Layouts de listagem e detalhe de produto",
          "Protótipo com Figma Make para validar fluxo",
          "Microcopy e hierarquia para mobile e desktop",
        ],
      },
      {
        title: "Prototype",
        items: [
          "Conexão Figma MCP → Cursor para gerar base de código",
          "Componentes e páginas iterados com agentes de IA",
          "Ajustes finos de UI após primeiras versões navegáveis",
        ],
      },
      {
        title: "Test",
        items: [
          "Navegação completa em ambiente local",
          "Revisão de estados vazios, loading e erro",
          "Refino de performance e consistência visual",
        ],
      },
      {
        title: "Deliver",
        items: [
          "Deploy do e-commerce em produção",
          "Case no Behance com o processo AI-first",
          "Repositório e documentação do workshop",
        ],
      },
    ],
    accent: "oklch(0.72 0.17 310)",
    artwork:
      "radial-gradient(115% 115% at 18% 12%, oklch(0.78 0.16 300) 0%, transparent 58%), radial-gradient(100% 100% at 90% 70%, oklch(0.62 0.14 230) 0%, transparent 62%), linear-gradient(145deg, oklch(0.3 0.07 290), oklch(0.17 0.04 274))",
    href: "https://www.behance.net/gallery/252844687/Galeria-Atelie",
  },
];