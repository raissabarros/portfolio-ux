/**
 * Fixed backdrop shared by every page: two accent glows over a faint blueprint
 * grid, faded out toward the bottom so the grid never competes with the content
 * sitting over it.
 *
 * Every layer is a static gradient. The glows were previously large circles
 * under `filter: blur(140px)`, which has to be re-rasterized whenever the layer
 * is invalidated and was the single most expensive paint on the page.
 *
 * Rendered inside the `isolate` main element so its negative z-index stays
 * scoped to that stacking context instead of sliding behind the page canvas.
 */
export function Ambience() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="ambience-glows absolute inset-0" />
      <div className="absolute inset-0 bg-blueprint [mask-image:radial-gradient(120%_80%_at_50%_0%,black,transparent_75%)] opacity-60" />
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-background to-transparent" />
    </div>
  );
}
