/**
 * Identidade e textos do site. Edite este arquivo (e os de timeline / cases)
 * para trocar o conteúdo de exemplo pelo real — as páginas só leem daqui.
 *
 * Tudo abaixo é placeholder até você preencher.
 */

export const site = {
  name: "Raissa Barros",
  role: "Product designer & engineer",
  location: "São Paulo, BR",
  email: "hello@example.com",
  /** Linha curta sob o nome no hero da home. */
  tagline: "O trabalho, a prova e exatamente quando cada um entrou.",
  /**
   * Uma ou duas frases de apresentação. Seja específica: o que você entrega
   * e para quem. Evite jargão de CV.
   */
  about:
    "Eu desenho e construo interfaces de produto de ponta a ponta — da primeira rodada de pesquisa ao componente que sobe em produção. A maior parte do meu trabalho mora na costura entre design systems e plataformas front-end.",
  links: {
    /** Deixe string vazia para esconder o link na home. */
    github: "",
    linkedin: "",
    dribbble: "",
    resume: "",
  },
} as const;

export type Site = typeof site;
