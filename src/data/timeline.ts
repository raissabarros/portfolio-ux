/**
 * Single source of truth for the interactive timeline.
 *
 * ⚠️ PLACEHOLDER CONTENT — replace every entry below with the real roles and
 * certifications from the Figma Make file. Nothing else in the app needs to
 * change: ordering, date formatting, duration maths, filtering and the progress
 * rail are all derived from this array at runtime.
 *
 * Rules the rest of the app relies on:
 *   - `start` / `end` are `YYYY-MM` strings.
 *   - `end: null` means "still ongoing" and renders as "Present".
 *   - For certifications, `end` is ignored; `start` is the issue date.
 *   - Entries may be listed in any order; `getTimelineEntries()` sorts them.
 */

export type TimelineKind = "experience" | "certification";

export interface TimelineEntry {
  /** Stable key. Also used as the deep-link anchor for the entry. */
  id: string;
  kind: TimelineKind;
  /** Job title, or the certification name. */
  title: string;
  /** Employer, or the certification issuer. */
  org: string;
  /** Optional short org descriptor shown under the title. */
  orgDetail?: string;
  location?: string;
  /** `YYYY-MM`. For certifications this is the issue date. */
  start: string;
  /** `YYYY-MM`, or `null` while ongoing. Ignored for certifications. */
  end: string | null;
  /** One or two sentences of context. */
  summary: string;
  /** Concrete outcomes. Kept short — these render as a bulleted list. */
  highlights?: string[];
  /** Tools and skills, rendered as chips. */
  skills?: string[];
  /** Certification credential identifier, shown verbatim. */
  credentialId?: string;
  /** Public verification link for a credential. */
  credentialUrl?: string;
}

export const timelineEntries: TimelineEntry[] = [
  {
    id: "lead-product-engineer",
    kind: "experience",
    title: "Lead Product Engineer",
    org: "Northbeam Studio",
    orgDetail: "Design and engineering studio, 40 people",
    location: "Remote — São Paulo, BR",
    start: "2024-02",
    end: null,
    summary:
      "I lead the front-end platform behind the studio's client work, and I own the design system that every project ships on top of.",
    highlights: [
      "Cut median page load from 4.1s to 1.3s by moving eleven client sites onto a shared rendering pipeline",
      "Built the component library now used by four product teams and every new engagement",
      "Grew the front-end guild from 3 to 9 engineers and run its weekly design review",
    ],
    skills: ["TypeScript", "Next.js", "React", "Design Systems", "WebGL", "Vercel"],
  },
  {
    id: "senior-frontend-engineer",
    kind: "experience",
    title: "Senior Front-end Engineer",
    org: "Cobalt Labs",
    orgDetail: "B2B analytics platform, Series B",
    location: "São Paulo, BR — Hybrid",
    start: "2021-08",
    end: "2024-01",
    summary:
      "I rebuilt the dashboard that customers spend most of their day inside, taking it from a slow monolith to a streaming, virtualised interface.",
    highlights: [
      "Rewrote the charting layer to render 250k data points without dropping frames",
      "Introduced visual regression testing, which caught 60+ layout breaks before release",
      "Shepherded the accessibility audit that took the product to WCAG 2.1 AA",
    ],
    skills: ["React", "D3", "Canvas", "Testing Library", "Playwright", "GraphQL"],
  },
  {
    id: "product-engineer",
    kind: "experience",
    title: "Product Engineer",
    org: "Vela Commerce",
    orgDetail: "Headless commerce for mid-market retail",
    location: "São Paulo, BR",
    start: "2019-05",
    end: "2021-07",
    summary:
      "First engineering hire on the storefront team. I shipped the checkout that carried the company through its first two Black Fridays.",
    highlights: [
      "Rebuilt checkout and lifted conversion 18% across 300+ merchant storefronts",
      "Handled 12x Black Friday traffic with zero downtime two years running",
      "Set up the CI pipeline that took releases from fortnightly to several per day",
    ],
    skills: ["React", "Node.js", "PostgreSQL", "Stripe", "Docker", "CI/CD"],
  },
  {
    id: "frontend-developer",
    kind: "experience",
    title: "Front-end Developer",
    org: "Praia Digital",
    orgDetail: "Digital agency",
    location: "Florianópolis, BR",
    start: "2017-09",
    end: "2019-04",
    summary:
      "Agency years: a new campaign site every few weeks, which is where I learned to make motion and layout hold up under a real deadline.",
    highlights: [
      "Delivered 20+ campaign sites for retail and entertainment clients",
      "Built the agency's reusable animation toolkit, cutting project setup to a single day",
    ],
    skills: ["JavaScript", "SCSS", "GSAP", "Webpack", "WordPress"],
  },
  {
    id: "aws-solutions-architect",
    kind: "certification",
    title: "AWS Certified Solutions Architect — Associate",
    org: "Amazon Web Services",
    location: "Online proctored",
    start: "2025-03",
    end: null,
    summary:
      "Designing resilient, cost-aware architectures on AWS: networking, storage tiers, failover and the trade-offs between them.",
    skills: ["AWS", "Cloud Architecture", "Cost Optimisation", "IAM"],
    credentialId: "AWS-SAA-2025-041872",
    credentialUrl: "https://aws.amazon.com/verification",
  },
  {
    id: "google-ux-design",
    kind: "certification",
    title: "Google UX Design Professional Certificate",
    org: "Google via Coursera",
    location: "Online",
    start: "2024-07",
    end: null,
    summary:
      "Seven-course programme covering research, wireframing, prototyping and usability testing, finished with three portfolio case studies.",
    skills: ["User Research", "Figma", "Prototyping", "Usability Testing"],
    credentialId: "COURSERA-UX-9F3K21QZ",
    credentialUrl: "https://coursera.org/verify/professional-cert",
  },
  {
    id: "certified-scrum-product-owner",
    kind: "certification",
    title: "Certified Scrum Product Owner (CSPO)",
    org: "Scrum Alliance",
    location: "São Paulo, BR",
    start: "2023-04",
    end: null,
    summary:
      "Backlog strategy, stakeholder alignment and release planning — the vocabulary I needed to run discovery with product rather than beside it.",
    skills: ["Agile", "Backlog Management", "Stakeholder Alignment"],
    credentialId: "CSPO-1184926",
    credentialUrl: "https://scrumalliance.org/community/profile",
  },
  {
    id: "meta-frontend-developer",
    kind: "certification",
    title: "Meta Front-End Developer Professional Certificate",
    org: "Meta via Coursera",
    location: "Online",
    start: "2022-02",
    end: null,
    summary:
      "Nine courses on React, responsive layout and version control, closing with a capstone build reviewed against Meta's engineering rubric.",
    skills: ["React", "HTML & CSS", "Git", "Responsive Design"],
    credentialId: "COURSERA-META-4XB7PL2M",
    credentialUrl: "https://coursera.org/verify/professional-cert",
  },
  {
    id: "figma-advanced-prototyping",
    kind: "certification",
    title: "Advanced Prototyping in Figma",
    org: "Config Academy",
    location: "Online",
    start: "2020-11",
    end: null,
    summary:
      "Interactive components, variables and conditional flows — how to hand engineering a prototype that already answers the edge cases.",
    skills: ["Figma", "Interaction Design", "Motion"],
    credentialId: "CFG-AP-88312",
  },
];
