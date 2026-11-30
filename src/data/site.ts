/**
 * Site-wide identity and copy. Edit this file (and the timeline / cases data
 * files) when swapping sample content for the real portfolio — page components
 * read from here and should not need touching for a content-only update.
 *
 * Everything below is placeholder until you fill it in.
 */

export const site = {
  name: "Raissa Barros",
  role: "Product designer & engineer",
  location: "São Paulo, BR",
  email: "hello@example.com",
  /** Short line under the name on the home hero. */
  tagline: "The work, the proof, and exactly when each one landed.",
  /**
   * One or two sentences of about-me copy. Keep it specific: what you ship,
   * who you ship it for. Avoid CV-speak.
   */
  about:
    "I design and build product interfaces end to end — from the first research pass to the component that lands in production. Most of my work sits at the seam between design systems and front-end platforms.",
  links: {
    /** Leave empty strings to hide a link from the home page. */
    github: "",
    linkedin: "",
    dribbble: "",
    resume: "",
  },
} as const;

export type Site = typeof site;
