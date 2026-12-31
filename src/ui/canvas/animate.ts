const LONGEST_FRAME = 0.05;

export function prefersStill(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Runs on every frame until you call what it gives back. */
export function animate(
  draw: (seconds: number, time: number) => void,
): () => void {
  let last = performance.now();
  let request = 0;

  const frame = (now: number): void => {
    draw(Math.min((now - last) / 1000, LONGEST_FRAME), now / 1000);
    last = now;
    request = requestAnimationFrame(frame);
  };

  request = requestAnimationFrame(frame);

  return () => cancelAnimationFrame(request);
}

/** Tells you when the canvas scrolls in or out of view. */
export function watchVisible(
  element: Element,
  onChange: (isVisible: boolean) => void,
): () => void {
  const observer = new IntersectionObserver((entries) => {
    onChange(entries.at(-1)!.isIntersecting);
  });

  observer.observe(element);

  return () => observer.disconnect();
}

/** The bar at the top of a phone's browser changes the height all the time, so only the width counts, and getting a height at all. */
export function watchWidth(element: Element, onChange: () => void): () => void {
  let width = element.clientWidth;
  let hasHeight = element.clientHeight > 0;

  const observer = new ResizeObserver(() => {
    const isTaller = !hasHeight && element.clientHeight > 0;

    if (element.clientWidth !== width || isTaller) {
      width = element.clientWidth;
      hasHeight = element.clientHeight > 0;
      onChange();
    }
  });

  observer.observe(element);

  return () => observer.disconnect();
}
