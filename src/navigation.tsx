import {
  ChevronDown,
  ChevronUp,
  ChevronsDownUp,
  ChevronsUpDown,
} from "lucide-react";
import {
  createContext,
  useContext,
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
              const reveal = () => {
                if (button?.matches(":focus")) {
                  button.scrollIntoView({
                    block: "nearest",
                    inline: "nearest",
                  });
                }
              };
              reveal();
              const fonts = currentTarget.ownerDocument.fonts;
              if (fonts?.status === "loading") void fonts.ready.then(reveal);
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

const AccordionGroup = createContext<string | undefined>(undefined);

export function Accordion({
  multiple = false,
  children,
  className = "",
  ...props
}: ComponentPropsWithoutRef<"div"> & { multiple?: boolean }) {
  const id = useId();
  return (
    <div {...props} className={`sh-accordion ${className}`}>
      <AccordionGroup.Provider value={multiple ? undefined : id}>
        {children}
      </AccordionGroup.Provider>
    </div>
  );
}

type DisclosureProps = ComponentPropsWithoutRef<"details"> & {
  summary: ReactNode;
  variant?: "default" | "details" | "inline" | "inset" | "receipt" | "question";
  meta?: ReactNode;
};

export const Disclosure = forwardRef<HTMLDetailsElement, DisclosureProps>(
  function Disclosure(
    {
      summary,
      variant = "default",
      meta,
      children,
      className = "",
      name,
      ...props
    },
    ref,
  ) {
    const group = useContext(AccordionGroup);
    const compact = variant === "inline" || variant === "inset";
    return (
      <details
        {...props}
        name={name ?? group}
        data-variant={variant}
        className={`sh-disclosure ${className}`}
        ref={ref}
      >
        <summary>
          {summary}
          {meta != null && <span className="sh-disclosure-meta">{meta}</span>}
          {variant === "question" ? (
            <>
              <ChevronsUpDown
                className="sh-when-closed"
                size={16}
                aria-hidden="true"
              />
              <ChevronsDownUp
                className="sh-when-open"
                size={16}
                aria-hidden="true"
              />
            </>
          ) : variant === "receipt" ? (
            <span className="sh-receipt-arrows" aria-hidden="true">
              <ChevronUp size={10} />
              <ChevronUp size={10} />
            </span>
          ) : (
            <ChevronDown
              className="sh-disclosure-arrow"
              size={compact ? 12 : variant === "details" ? 14 : 16}
              aria-hidden="true"
            />
          )}
        </summary>
        <div>{children}</div>
      </details>
    );
  },
);

export function ExternalLink({
  variant = "inline",
  href,
  children,
  className = "",
  ...props
}: Omit<ComponentPropsWithoutRef<"a">, "href" | "rel" | "target"> & {
  variant?: "inline" | "reference" | "menu" | "address";
  href: string | null;
}) {
  if (!href) return <span className={className}>{children}</span>;
  return (
    <a
      {...props}
      className={`sh-external ${className}`}
      data-variant={variant}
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
        fill="currentColor"
      >
        <rect width="15.6923" height="15.6923" rx="4.708" opacity=".12" />
        <path d="M3.725 4.315h3.94v.912h-3.03v5.827h5.829V7.86h.911v4.105h-7.65Z" />
        <path d="M8.692 3.14 12.317 3.247 12.425 6.883 11.59 6.86 11.527 4.666 8.47 7.714 7.846 7.093 10.899 4.038 8.71 3.978Z" />
      </svg>
      <span className="sh-new-tab"> (opens in a new tab)</span>
    </a>
  );
}
