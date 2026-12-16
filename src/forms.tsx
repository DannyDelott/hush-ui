import {
  forwardRef,
  useId,
  useImperativeHandle,
  useRef,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";

type InputProps = ComponentPropsWithoutRef<"input">;
type TextProps = Omit<
  InputProps,
  "type" | "value" | "defaultValue" | "onChange"
> & {
  value: string;
  onValueChange: (value: string) => void;
};

export const Field = forwardRef<
  HTMLInputElement,
  InputProps & {
    label: ReactNode;
    hint?: ReactNode;
    error?: ReactNode;
    leading?: ReactNode;
    trailing?: ReactNode;
  }
>(function Field(
  { label, hint, error, leading, trailing, id, className = "", ...props },
  ref,
) {
  const uid = useId();
  const inputId = id ?? uid;
  const invalid = Boolean(error);
  const description = [
    props["aria-describedby"],
    hint && uid + "-hint",
    invalid && uid + "-error",
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <div className="sh-field">
      <label htmlFor={inputId}>{label}</label>
      <div className="sh-field-row">
        {leading}
        <input
          {...props}
          className={className}
          id={inputId}
          ref={ref}
          aria-invalid={invalid || props["aria-invalid"]}
          aria-describedby={description || undefined}
        />
        {trailing}
      </div>
      {hint && <span id={uid + "-hint"}>{hint}</span>}
      {invalid && (
        <span role="alert" id={uid + "-error"}>
          {error}
        </span>
      )}
    </div>
  );
});

export const SearchInput = forwardRef<
  HTMLInputElement,
  TextProps & { clearLabel?: string }
>(function SearchInput(
  { value, onValueChange, clearLabel = "Clear search", ...props },
  ref,
) {
  const input = useRef<HTMLInputElement>(null);
  useImperativeHandle(ref, () => input.current!, []);
  return (
    <div className="sh-field-row sh-search">
      <svg
        width="12"
        height="12"
        viewBox="0 0 12 12"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        aria-hidden="true"
      >
        <circle cx="5" cy="5" r="3.9" />
        <path d="m8 8 3 3" strokeLinecap="round" />
      </svg>
      <input
        placeholder="Search"
        {...props}
        ref={input}
        type="search"
        value={value}
        onChange={(event) => onValueChange(event.currentTarget.value)}
      />
      {value && !props.disabled && !props.readOnly && (
        <button
          type="button"
          aria-label={clearLabel}
          onClick={() => {
            input.current?.focus();
            onValueChange("");
          }}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <path d="m3 3 8 8m0-8-8 8" strokeLinecap="round" />
          </svg>
        </button>
      )}
    </div>
  );
});

export const Select = forwardRef<
  HTMLSelectElement,
  Omit<ComponentPropsWithoutRef<"select">, "multiple" | "size">
>(function Select({ className = "", ...props }, ref) {
  return (
    <span className="sh-select">
      <select {...props} className={className} ref={ref} />
      <svg
        width="14"
        height="14"
        viewBox="0 0 14 14"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        aria-hidden="true"
      >
        <path d="m3 5 4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
});

export const NumericInput = forwardRef<
  HTMLInputElement,
  Omit<TextProps, "inputMode"> & { precision?: number }
>(function NumericInput(
  { value, onValueChange, precision, className = "", ...props },
  ref,
) {
  if (
    precision !== undefined &&
    (!Number.isSafeInteger(precision) || precision < 0)
  ) {
    throw new RangeError("Precision must be a nonnegative integer.");
  }
  return (
    <input
      {...props}
      ref={ref}
      className={`sh-input ${className}`}
      type="text"
      inputMode={precision === 0 ? "numeric" : "decimal"}
      value={value}
      onChange={(event) => {
        const next = event.currentTarget.value.replace(",", ".");
        if (!/^\d*(?:\.\d*)?$/.test(next)) return;
        const point = next.indexOf(".");
        if (
          point !== -1 &&
          precision !== undefined &&
          (precision === 0 || next.length - point - 1 > precision)
        )
          return;
        onValueChange(next);
      }}
    />
  );
});

type ChoiceProps = Omit<InputProps, "type" | "role"> & { children: ReactNode };

const Choice = forwardRef<
  HTMLInputElement,
  ChoiceProps & { kind: "checkbox" | "switch" }
>(function Choice({ children, kind, ...props }, ref) {
  return (
    <label className="sh-choice">
      <input {...props} ref={ref} type="checkbox" role={kind} />
      <span aria-hidden="true">
        {kind === "checkbox" && (
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path
              d="m2 7 3.5 3.5 6.5-7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </span>
      {children}
    </label>
  );
});

export const Checkbox = forwardRef<HTMLInputElement, ChoiceProps>(
  function Checkbox(props, ref) {
    return <Choice {...props} kind="checkbox" ref={ref} />;
  },
);

export const Switch = forwardRef<HTMLInputElement, ChoiceProps>(
  function Switch(props, ref) {
    return <Choice {...props} kind="switch" ref={ref} />;
  },
);

export const Chip = forwardRef<
  HTMLButtonElement,
  Omit<ComponentPropsWithoutRef<"button">, "type" | "aria-pressed"> & {
    pressed: boolean;
    onPressedChange: (pressed: boolean) => void;
  }
>(function Chip(
  { pressed, onPressedChange, className = "", onClick, ...props },
  ref,
) {
  return (
    <button
      {...props}
      ref={ref}
      className={`sh-chip ${className}`}
      type="button"
      aria-pressed={pressed}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) onPressedChange(!pressed);
      }}
    />
  );
});

type ThemeMode = "light" | "dark";

export function ThemeSwitch({
  mode,
  onModeChange,
}: {
  mode: ThemeMode;
  onModeChange: (mode: ThemeMode) => void;
}) {
  const next = mode === "dark" ? "light" : "dark";
  return (
    <button
      type="button"
      className="sh-theme-switch"
      data-mode={mode}
      aria-label={`Use ${next} theme`}
      onClick={() => onModeChange(next)}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
      </svg>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M21 12A9 9 0 1 1 12 3a6.5 6.5 0 0 0 9 9Z" />
      </svg>
    </button>
  );
}
