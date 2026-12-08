/**
 * Inertial wheel scrolling for the page on mouse/trackpad devices (Lenis, loaded lazily).
 * Phones keep native touch scrolling; reduced-motion users keep native scrolling.
 * Scrollable boxes inside the page (lists, drawers, PhET) scroll natively (allowNestedScroll),
 * and while something locks the page (body overflow hidden, e.g. the full-screen sim player)
 * Lenis steps aside so the page behind does not move.
 */
export function shouldSmoothScroll(win: Pick<Window, 'matchMedia'> = window): boolean {
  return (
    win.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !win.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

let lenis: { scrollTo: (target: number, opts: { immediate: boolean; force: boolean }) => void } | null = null;

/** Jump to the top at once, also cancelling any glide still in progress. */
export function scrollToTopNow(): void {
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
  else window.scrollTo(0, 0);
}

export async function startSmoothScroll(): Promise<void> {
  // shortcut: decided once at load; switching OS reduce-motion takes effect on the next reload.
  if (typeof window === 'undefined' || !shouldSmoothScroll()) return;
  const [{ default: Lenis }] = await Promise.all([import('lenis'), import('lenis/dist/lenis.css')]);
  lenis = new Lenis({
    autoRaf: true,
    lerp: 0.1,
    allowNestedScroll: true,
    virtualScroll: () => document.body.style.overflow !== 'hidden',
  });
}
