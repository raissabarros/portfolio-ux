/**
 * Fonte única da timeline interativa — alinhada ao CV (PT).
 *
 * Regras usadas pelo app:
 *   - `start` / `end` em `YYYY-MM`.
 *   - `end: null` = em andamento (“atual”).
 *   - Em certificações, `end` é ignorado; `start` = data de conclusão/emissão.
 */

export type TimelineKind = "experience" | "certification";

export interface TimelineEntry {
  id: string;
  kind: TimelineKind;
  title: string;
  org: string;
  orgDetail?: string;
  location?: string;
  start: string;
  end: string | null;
  summary: string;
  highlights?: string[];
  skills?: string[];
  credentialId?: string;
  credentialUrl?: string;
  /** Rótulo do link quando há `credentialUrl` sem `credentialId`. */
  credentialLinkLabel?: string;
}

export const timelineEntries: TimelineEntry[] = [
  {
    id: "instituicao-financeira",
    kind: "experience",
    title: "UX/UI Designer & Product Designer",
    org: "Instituição financeira nacional",
    orgDetail: "Projetos internos · Design Thinking e Scrum",
    location: "Fortaleza, CE — Brasil",
    start: "2023-04",
    end: null,
    summary:
      "Projetos internos de gestão documental e assinatura digital. Design Thinking e Scrum, design system em protótipos de alta fidelidade e handoff de acessibilidade para desenvolvedores, com validação por usuários internos.",
    highlights: [
      "Gestão documental: do acolhimento informal no Teams e planilhas para sistema formal com status, prazos e aprovações visíveis",
      "Discovery, mapeamento do fluxo em etapas/status/caminhos e protótipo para solicitante vs. quem acolhe/desenvolve",
      "Cerca de quinze pessoas em testes de usabilidade com iterações até homologação ficar clara no produto",
    ],
    skills: ["Figma", "FigJam", "SharePoint", "Design System", "Acessibilidade", "Scrum"],
  },
  {
    id: "dell-technologies",
    kind: "experience",
    title: "UX/UI Designer & Product Designer",
    org: "Dell Technologies",
    orgDetail: "Projeto internacional · Gestão de aplicações",
    location: "Remoto — reuniões em inglês",
    start: "2021-07",
    end: "2023-01",
    summary:
      "Projeto global para colaboradores, com foco em autogestão de aplicações e sistemas. Coordenação com stakeholders, usuários e desenvolvedores em Design Thinking e Scrum.",
    highlights: [
      "Protótipos em baixa e alta fidelidade com validação por usuários",
      "Alinhamento contínuo com times internacionais",
      "Condução de ritos ágeis e comunicação diária em inglês",
    ],
    skills: ["Figma", "FigJam", "Confluence", "Miro", "Design Thinking", "Scrum"],
  },
  {
    id: "atlantico-monitor",
    kind: "experience",
    title: "Monitora do Curso de User Experience",
    org: "Atlântico Academy Future",
    location: "Remoto",
    start: "2021-10",
    end: "2021-12",
    summary:
      "Acompanhamento do progresso dos alunos e assistência pedagógica no curso de UX, com comunicação e colaboração via Discord.",
    highlights: [
      "Suporte a exercícios e dúvidas de UI/UX",
      "Facilitação de comunicação assíncrona com a turma",
    ],
    skills: ["Mentoria", "UX", "Discord", "Comunicação"],
  },
  {
    id: "governo-ceara",
    kind: "experience",
    title: "UX/UI Designer & Product Designer",
    org: "Governo do Estado do Ceará",
    location: "Fortaleza, CE — Brasil",
    start: "2020-08",
    end: "2021-06",
    summary:
      "UX/UI para o ecossistema do Programa Mais Infância (SPS): Design Thinking, protótipos, validação com stakeholders e ícones/avatares — política para crianças 0–5 anos nos 184 municípios.",
    highlights: [
      "Programa Mais Infância: pilares Nascer, Crescer, Aprender e Brincar",
      "Serviços digitais e presença no portal Iris Social (SPS)",
      "Biblioteca visual e validação com órgãos da proteção social",
    ],
    skills: ["Figma", "Jira", "Design Thinking", "Setor público", "Mais Infância"],
    credentialUrl: "https://spssocial.sps.ce.gov.br/programa-mais-infancia",
    credentialLinkLabel: "Site do Programa Mais Infância",
  },
  {
    id: "cesar-summer",
    kind: "experience",
    title: "UX/UI Designer & Product Designer",
    org: "CESAR",
    orgDetail: "Summer Job · desafio Itaú",
    location: "Recife, PE — Brasil",
    start: "2020-01",
    end: "2020-02",
    summary:
      "CESAR Summer Job (edição 2020.1): seis semanas com desafio real do Itaú — Design Thinking, protótipo em Adobe XD e testes de usabilidade. Case no Behance.",
    highlights: [
      "Desafio patrocinado pelo Itaú em programa de inovação aberta",
      "Protótipo e validação com usuários dentro do prazo do Summer Job",
      "Mentoria CESAR em UX, negócio e técnica",
    ],
    skills: ["Adobe XD", "Design Thinking", "Usabilidade", "Itaú"],
    credentialUrl: "https://www.behance.net/gallery/100547199/CESAR-Summer-Job",
  },
  {
    id: "multiplica-digital",
    kind: "experience",
    title: "UX/UI Designer",
    org: "Multiplica Digital",
    location: "Fortaleza, CE — Brasil",
    start: "2019-08",
    end: "2019-09",
    summary:
      "Apoio na prototipagem de landing pages, sites e aplicativos, consolidando princípios de UI/UX e design centrado no usuário.",
    skills: ["Adobe XD", "UI", "Landing pages", "Prototipagem"],
  },
  {
    id: "aval-engenharia",
    kind: "experience",
    title: "UX/UI Designer",
    org: "Aval Engenharia",
    orgDetail: "Estágio · software AGILEAN",
    location: "Fortaleza, CE — Brasil",
    start: "2019-02",
    end: "2019-07",
    summary:
      "Protótipos para o software AGILEAN com IHC e design centrado no usuário. Avaliação heurística da primeira versão do produto.",
    highlights: [
      "Avaliação heurística documentada da v1 do AGILEAN",
      "Interfaces alinhadas a princípios de interação humano-computador",
    ],
    skills: ["Adobe XD", "Heurísticas", "IHC", "Prototipagem"],
  },
  {
    id: "graduacao-design-digital",
    kind: "certification",
    title: "Bacharelado em Design Digital",
    org: "Universidade Federal do Ceará (UFC)",
    orgDetail: "Campus Quixadá",
    location: "Quixadá, CE — Brasil",
    start: "2022-12",
    end: null,
    summary: "Formação em design digital com ênfase em mídia, interação e projetos de IHC.",
    skills: ["Design Digital", "IHC", "Projeto"],
  },
  {
    id: "workshop-figma-cursor",
    kind: "certification",
    title: "Workshop Do Figma ao Deploy com Cursor",
    org: "AI Creative Builders",
    orgDetail: "3ª edição · Lucas Marte",
    location: "Online · 16h",
    start: "2026-07",
    end: null,
    summary:
      "Fluxo AI-first do design ao produto publicado: Design Scope, tokens no Figma, Figma Make, MCP → Cursor, agentes, front-end, back-end, Supabase e deploy.",
    skills: ["Figma", "Figma MCP", "Cursor", "Vercel", "Supabase"],
  },
  {
    id: "pre-mba-ia-ux",
    kind: "certification",
    title: "Pré-MBA em Inovação Orientada a IA e UX",
    org: "Unifast / Leandro Rezende (UX Unicórnio)",
    location: "Online · 16h",
    start: "2026-01",
    end: null,
    summary:
      "IA em UX Research e discovery, agentes e automação para designers, ResearchOps/DesignOps e estratégia de produto com foco em validação.",
    skills: ["IA", "UX Research", "Product Discovery", "DesignOps"],
  },
  {
    id: "ihc-2019-padimpet",
    kind: "certification",
    title: "1º lugar — Competição de Design IHC 2019",
    org: "SBC · XVIII Simpósio IHC",
    orgDetail: "Projeto PadimPet · UFC Quixadá",
    location: "Brasil",
    start: "2019-10",
    end: null,
    summary:
      "PadimPet: app para abrigos e padrinhos + dispenser inteligente de ração. Pesquisa com mais de 90 pessoas no Brasil e 6 abrigos; metodologia PD3. Case no Behance.",
    highlights: [
      "1º lugar na Competição de Design do IHC 2019",
      "91 respostas de pesquisa e 6 abrigos mapeados",
      "Protótipo do dispenser validado no campus da UFC Quixadá",
    ],
    skills: ["PD3", "Pesquisa", "IHC", "Hardware embarcado", "Behance"],
    credentialUrl: "https://www.behance.net/gallery/96785393/PadimPet",
  },
  {
    id: "ihc-2017-progster",
    kind: "certification",
    title: "1º lugar — Competição de Design IHC 2017",
    org: "SBC · XVI Simpósio IHC",
    orgDetail: "Projeto Progster · UFC Quixadá",
    location: "Joinville, SC — Brasil",
    start: "2017-10",
    end: null,
    summary:
      "Progster (1º lugar): análise, síntese e avaliação — tabuleiro + app Bluetooth para lógica de programação (7–9 anos). Case no Behance.",
    highlights: [
      "1º lugar na Competição de Design (tema educação infantil · IHC 2017)",
      "Interface multimodal: peças no tabuleiro físico + cenário digital no dispositivo",
      "Pesquisa de campo e bibliográfica; equipe Design Digital UFC Quixadá",
    ],
    skills: ["IHC", "Educação infantil", "Pensamento computacional", "Interação multimodal", "Behance"],
    credentialUrl: "https://www.behance.net/gallery/95910067/Progster",
  },
];