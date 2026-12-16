import { useLayoutEffect, useRef, type ReactNode } from "react";

type Value = number | bigint | null | undefined;

export function ValueChange({
  value,
  children,
}: {
  value: Value;
  children?: ReactNode;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const known =
    value != null && (typeof value === "bigint" || Number.isFinite(value));
  const previous = useRef(known ? value : null);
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
    const layer = ref.current;
    layer.dataset.text = layer.parentElement?.textContent ?? "";
    layer.dataset.direction = value > old ? "up" : "down";
    const animation = layer.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: 500,
      easing: "cubic-bezier(.22,1,.36,1)",
    });
    return () => animation.cancel();
  }, [value, known]);
  return (
    <span className="sh-change">
      {known ? (children ?? String(value)) : "—"}
      <span ref={ref} aria-hidden="true" />
    </span>
  );
}
