import {
  forwardRef,
  useId,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";
import { useSelectionIndicator } from "./selection.js";

type Tab = {
  value: string;
  label: string;
  content: ReactNode;
  disabled?: boolean;
};

export function Tabs({
  variant = "default",
  label,
  items,
  value,
  onChange,
}: {
  variant?: "default" | "underline" | "plain";
  label: string;
  items: readonly Tab[];
  value: string;
  onChange: (value: string) => void;
}) {
  const id = useId();
  const available = items.filter((item) => !item.disabled);
  const active = available.find((item) => item.value === value) ?? available[0];

  const tablist = useSelectionIndicator(
    active?.value,
    ':scope > button[aria-selected="true"] > i',
  );
  return (
    <div className="sh-tabs" data-variant={variant}>
      <div ref={tablist} role="tablist" aria-label={label}>
        {items.map((item, index) => (
          <button
            key={item.value}
            type="button"
            role="tab"
            disabled={item.disabled}
            id={id + "-tab-" + index}
            aria-controls={id + "-panel-" + index}
            aria-selected={active === item}
            tabIndex={active === item ? 0 : -1}
            onClick={() => onChange(item.value)}
            onKeyDown={(event) => {
              if (event.altKey || event.ctrlKey || event.metaKey) return;
              const { key, currentTarget } = event;
              const current = available.indexOf(item);
              const last = available.length - 1;
              let target;
              if (key === "Home") target = 0;
              else if (key === "End") target = last;
              else if (key === "ArrowLeft" || key === "ArrowRight") {
                const rtl = currentTarget.matches(":dir(rtl)");
                const step = (key === "ArrowRight") !== rtl ? 1 : -1;
                target = (current + step + available.length) % available.length;
              } else return;
              event.preventDefault();
              const next = available[target];
              const button = currentTarget.ownerDocument.getElementById(
                id + "-tab-" + items.indexOf(next),
              );
              button?.focus({ preventScroll: true });
              button?.scrollIntoView({ block: "nearest", inline: "nearest" });
              onChange(next.value);
            }}
          >
            {variant === "underline" && <i aria-hidden="true" />}
            {item.label}
          </button>
        ))}
      </div>
      {items.map((item, index) => (
        <div
          key={item.value}
          id={id + "-panel-" + index}
          role="tabpanel"
          aria-labelledby={id + "-tab-" + index}
          hidden={item !== active}
          tabIndex={0}
        >
          {item.content}
        </div>
      ))}
    </div>
  );
}

export const Disclosure = forwardRef<
  HTMLDetailsElement,
  ComponentPropsWithoutRef<"details"> & { summary: ReactNode }
>(function Disclosure({ summary, children, className = "", ...props }, ref) {
  return (
    <details {...props} className={`sh-disclosure ${className}`} ref={ref}>
      <summary>
        {summary}
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16">
          <path
            d="m3 6 5 5 5-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      </summary>
      <div>{children}</div>
    </details>
  );
});

export function ExternalLink({
  href,
  children,
  className = "",
  ...props
}: Omit<ComponentPropsWithoutRef<"a">, "href" | "rel" | "target"> & {
  href: string | null;
}) {
  if (!href) return <span className={className}>{children}</span>;
  return (
    <a
      {...props}
      className={`sh-external ${className}`}
      href={href}
      rel="noopener noreferrer"
      target="_blank"
    >
      {children}
      <svg
        aria-hidden="true"
        width="16"
        height="16"
        viewBox="0 0 16 16"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        strokeWidth="1.5"
      >
        <path d="M4 12 12 4M4.5 4H12v7.5" />
      </svg>
      <span className="sh-new-tab"> (opens in a new tab)</span>
    </a>
  );
}
