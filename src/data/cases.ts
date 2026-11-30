/**
 * Selected case studies for /cases.
 *
 * ⚠️ PLACEHOLDER CONTENT — replace with the real projects. The 3D cases
 * component that was built outside this repository can replace the gallery
 * presentation later; this data shape is what both the current gallery and a
 * drop-in 3D component should consume.
 *
 * Entries may be listed in any order; the page sorts featured first, then by
 * `year` descending.
 */

export type CaseStatus = "shipped" | "in-progress" | "concept";

export interface CaseStudy {
  /** Stable key. Also used as the deep-link anchor. */
  id: string;
  title: string;
  /** One-line client / product name. */
  client: string;
  year: number;
  status: CaseStatus;
  /** One sentence that names the problem. */
  problem: string;
  /** One or two sentences on what shipped. */
  outcome: string;
  /** Role on the project. */
  role: string;
  /** Accent drawn from the site palette: 1 = violet, 2 = blue, 3 = teal. */
  accent: 1 | 2 | 3;
  /** Tools and skills, rendered as chips. */
  skills?: string[];
  /** Optional external URL (live product, case write-up, Figma). */
  href?: string;
  /** Pin to the top of the gallery. */
  featured?: boolean;
}

export const caseStudies: CaseStudy[] = [
  {
    id: "northbeam-design-system",
    title: "Northbeam Design System",
    client: "Northbeam Studio",
    year: 2025,
    status: "shipped",
    featured: true,
    accent: 1,
    role: "Lead product engineer",
    problem:
      "Four product teams were shipping incompatible UI, so every new engagement started by rebuilding the same buttons.",
    outcome:
      "A shared component library and token set that every new client site now ships on, cutting time-to-first-screen by roughly half.",
    skills: ["Design Systems", "React", "TypeScript", "Figma"],
  },
  {
    id: "cobalt-dashboard",
    title: "Streaming analytics dashboard",
    client: "Cobalt Labs",
    year: 2023,
    status: "shipped",
    featured: true,
    accent: 2,
    role: "Senior front-end engineer",
    problem:
      "The customer-facing dashboard stalled under real data volumes and could not keep a 60fps chart open.",
    outcome:
      "A virtualised, streaming interface that holds 250k points without dropping frames, and an accessibility pass to WCAG 2.1 AA.",
    skills: ["React", "D3", "Canvas", "GraphQL"],
  },
  {
    id: "studio-marketing-rebuild",
    title: "Studio marketing rebuild",
    client: "Northbeam Studio",
    year: 2024,
    status: "shipped",
    accent: 3,
    role: "Product engineer",
    problem:
      "Eleven client marketing sites shared almost no rendering code, so a performance fix had to be reapplied eleven times.",
    outcome:
      "A shared rendering pipeline that brought median page load from 4.1s to 1.3s across the portfolio.",
    skills: ["Next.js", "Vercel", "WebGL"],
  },
  {
    id: "portfolio-3d-cases",
    title: "3D cases component",
    client: "This portfolio",
    year: 2026,
    status: "in-progress",
    accent: 1,
    role: "Designer & engineer",
    problem:
      "The selected-work page needed the same presence as the career timeline without becoming a second, heavier app.",
    outcome:
      "Being moved into this repository as /cases — the page already inherits the site tokens, typography and smooth scroll.",
    skills: ["Motion", "CSS 3D", "Next.js"],
  },
];
