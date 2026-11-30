# Portfolio — Raissa Barros

A multi-page portfolio site. Three routes share one Next.js app, so the fonts,
colour tokens, backdrop and smooth-scroll provider only exist once:

| Route | What it is |
| --- | --- |
| `/` | Home — hero, stats, and links into the other two pages |
| `/timeline` | Scroll-driven career timeline (roles + certifications on one spine) |
| `/cases` | Selected case studies (gallery in the timeline’s visual language; drop-in point for the 3D component) |

Each page is still viewable on its own URL while you build it — that is the
reason for routes rather than three separate apps.

## Running it locally

Built and verified on Node 22. Then:

```bash
npm install
npm run dev
```

Then open <http://127.0.0.1:43917>.

No environment variables, database or external services are needed — every page
renders from local data files under `src/data/`.

Other scripts:

```bash
npm run build      # production build
npm run typecheck  # tsc --noEmit
npm run lint       # eslint
```

## Editing the content

Three data files, all placeholders until you fill them in:

| File | What it drives |
| --- | --- |
| `src/data/site.ts` | Name, role, tagline, about, email, social links |
| `src/data/timeline.ts` | Roles and certifications on `/timeline` |
| `src/data/cases.ts` | Case studies on `/cases` |

Nothing else needs to change for a content-only update. The 3D cases component
(built outside this repo) swaps in by replacing `CasesGallery` in
`src/app/cases/page.tsx`; the data shape in `cases.ts` is already shared.

Each entry looks like this:

```ts
{
  id: "lead-product-engineer",       // stable key, also the #anchor
  kind: "experience",                // "experience" | "certification"
  title: "Lead Product Engineer",    // role, or certification name
  org: "Northbeam Studio",           // employer, or issuer
  orgDetail: "Design studio, 40 people",   // optional line under the title
  location: "Remote — São Paulo, BR",      // optional
  start: "2024-02",                  // YYYY-MM
  end: null,                         // YYYY-MM, or null while ongoing
  summary: "One or two sentences of context.",
  highlights: ["Concrete outcome", "Another one"],   // optional bullets
  skills: ["TypeScript", "Next.js"],                 // optional chips
  credentialId: "AWS-SAA-2025-041872",               // certifications only
  credentialUrl: "https://aws.amazon.com/verification",
}
```

Derived automatically, so you never hand-maintain them:

- **Ordering** — newest `start` first, regardless of array order.
- **Date labels** — `"Feb 2024 — Present"` for roles, `"Issued Mar 2025"` for certifications.
- **Durations** — `"2 yr 5 mo"`, recalculated against today for ongoing roles.
- **Counts and "years shipping"** — the filter tabs and hero stats.
- **Monograms** — the initials badge on each card, from the org name.

`end: null` marks a role as current, which adds a pulsing ring to its spine node
and a "Current" chip to the card.

## How the motion works

| Layer | Mechanism |
| --- | --- |
| Page scrolling | [Lenis](https://github.com/darkroomengineering/lenis) in `src/components/smooth-scroll.tsx`, using `lerp` so wheel input eases continuously instead of restarting a tween per notch |
| Card 3D pass | `useScroll` per row, mapped to `rotateX` / `rotateY` / `translateZ` / `scale` / `opacity` |
| Spine fill | One `useScroll` over the whole list, revealing a full-height gradient via `clip-path` so the colour ramp keeps a fixed scale |
| Active entry | `useInView` with a thin band at the viewport's middle, lifted into the sticky scrubber and the spine node glow |
| Pointer tilt | Independent springs on a nested transform layer, so hovering a card tilts it toward the cursor without disturbing its scroll transform |

Cards alternate sides of the spine on `md` and up, and collapse to a single
left-aligned column below that. Each card gets its own `perspective` so slabs at
the edge of a wide viewport are not distorted by a shared vanishing point.

Everything is gated behind `prefers-reduced-motion`: Lenis drops to `lerp: 1`, the
3D pass becomes a plain fade, and pointer tilt is disabled.

### Performance constraints

Nine cards transforming in 3D on every scroll frame leaves very little headroom,
so a few things here are deliberate and look like omissions:

- **No `useSpring` on anything scroll-linked.** Lenis already hands over an eased
  scroll position, so spring-smoothing a value derived from it just adds a second
  animation loop per card — ten of them — for a lag that is barely perceptible.
- **No `backdrop-filter`, anywhere.** On a card it has to be recomposited through
  a 3D transform; on the sticky scrubber it reads back the pixels behind it every
  scroll frame. The layered gradient in `.surface-slab` reads as glass instead.
- **Background glows are gradients, not blurred shapes.** `filter: blur(140px)`
  over a 34rem element is expensive to rasterize and a radial gradient is
  indistinguishable from it here.
- **No `will-change: transform` on the cards.** Pinning nine of them to their own
  composited 3D layer costs more than the re-rasterization it avoids.
- **Looping animations are CSS, not Motion.** The halo on an ongoing role's node
  runs forever, and driving it from Motion would keep the main thread busy with
  the page idle and the node off screen.

Anything scroll-linked or pointer-linked should animate `transform` and `opacity`
only. The cautionary tale is a glow that used to follow the cursor across each
card: it was a `radial-gradient` string rebuilt from the pointer position every
frame, so it repainted the whole card continuously while hovering. It has since
been removed, but the trap is easy to walk back into with any background,
`box-shadow` or `filter` driven from a pointer or scroll position.

## Layout

```
src/
  app/
    layout.tsx                 fonts, Lenis, nav, footer, ambience — shared by every page
    page.tsx                   /
    timeline/page.tsx          /timeline
    cases/page.tsx             /cases
    globals.css                dark-only tokens, accent ramp, slab + grid utilities
  components/
    ambience.tsx               fixed backdrop (shared)
    site-nav.tsx               sticky top nav (shared)
    site-footer.tsx            footer (shared)
    smooth-scroll.tsx          one Lenis provider for the whole site
    timeline/                  scroll-driven 3D career timeline
    cases/cases-gallery.tsx    gallery until the 3D cases component is moved in
    ui/                        shadcn/ui primitives
  data/
    site.ts                    identity + links
    timeline.ts                roles + certifications
    cases.ts                   case studies
  lib/
    timeline.ts                sorting, date formatting, durations, monograms
    cases.ts                   case sorting + accent helpers
```

## Stack

Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · shadcn/ui · Motion · Lenis
