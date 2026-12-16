import { useLayoutEffect, useRef, type ReactNode } from "react";

type Value = number | bigint | null | undefined;

export function ValueChange({
  value,
  children,
}: {
  value: Value;
  children?: ReactNode;
}) {
  const previous = useRef(value);
  const ref = useRef<HTMLSpanElement>(null);
  const known =
    value != null && (typeof value === "bigint" || Number.isFinite(value));
  useLayoutEffect(() => {
    const old = previous.current;
    previous.current = known ? value : null;
    if (
      !known ||
      value == null ||
      old == null ||
      old === value ||
      !ref.current?.animate ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const color = value > old ? "var(--sh-success)" : "var(--sh-error)";
    const animation = ref.current.animate(
      [
        {
          color,
          backgroundColor: `color-mix(in srgb, ${color} 8%, transparent)`,
        },
        {
          color: getComputedStyle(ref.current).color,
          backgroundColor: "transparent",
        },
      ],
      { duration: 500, easing: "cubic-bezier(.22,1,.36,1)" },
    );
    return () => animation.cancel();
  }, [value, known]);
  return (
    <span ref={ref} className="sh-number">
      {known ? (children ?? String(value)) : "—"}
    </span>
  );
}
