const NAV_HEIGHT = 96;

/** Uses layout offsets, which ignore the transforms of a running animation. */
export function scrollToId(id: string) {
  let node = document.getElementById(id);
  if (!node) return;
  let top = 0;
  while (node) {
    top += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: top - NAV_HEIGHT, behavior: reduced ? "auto" : "smooth" });
}
