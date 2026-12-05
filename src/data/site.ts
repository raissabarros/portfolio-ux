/**
 * Identidade e textos do site. Edite este arquivo (e os de timeline / cases)
 * para trocar o conteúdo — as páginas só leem daqui.
 */

export const site = {
  name: "Raíssa Barros",
  role: "UX/UI & Product Designer",
  location: "Fortaleza, CE — Brasil",
  email: "rahbarros@gmail.com",
  /** Linha curta sob o nome no hero da home. */
  tagline: "Design centrado no usuário, do discovery ao handoff acessível.",
  about:
    "Designer sênior, graduada em Design Digital pela UFC. Bicampeã na Competição de Design do IHC (2017 e 2019). Aplico Design Thinking em pesquisa com usuários, testes de usabilidade, avaliação heurística e protótipos de alta fidelidade — com handoff de acessibilidade para orientar o desenvolvimento.",
  links: {
    /** Deixe string vazia para esconder o link na home. */
    github: "",
    linkedin: "",
    dribbble: "",
    resume: "",
  },
} as const;

export type Site = typeof site;