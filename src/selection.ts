import { useLayoutEffect, useRef } from "react";

export function useSelectionIndicator(
  value: string | undefined,
  selector: string,
) {
  const group = useRef<HTMLDivElement>(null);
  const previous = useRef<HTMLElement | null>(null);
  useLayoutEffect(() => {
    const from = previous.current;
    const to = group.current?.querySelector<HTMLElement>(selector) ?? null;
    previous.current = to;
    if (!to || !from?.isConnected || from === to || !to.animate) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;

    const start = from.getBoundingClientRect();
    from.getAnimations().forEach((animation) => animation.cancel());
    const end = to.getBoundingClientRect();
    if (!start.width || !end.width) return;
    const slide = to.animate(
      Array.from({ length: 33 }, (_, i) => {
        const t = i / 60;
        const remaining =
          Math.exp(-15 * t) * (Math.cos(13 * t) + (15 / 13) * Math.sin(13 * t));
        return {
          transform: `translateX(${(start.x - end.x) * remaining}px)`,
          width: `${end.width + (start.width - end.width) * remaining}px`,
        };
      }),
      { duration: 533 },
    );
    const stop = () => slide.cancel();
    window.addEventListener("resize", stop);
    motion.addEventListener("change", stop);
    return () => {
      window.removeEventListener("resize", stop);
      motion.removeEventListener("change", stop);
    };
  }, [value, selector]);
  return group;
}
