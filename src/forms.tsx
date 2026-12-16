import { Moon, Sun, X, Search } from "lucide-react";
import {
  forwardRef,
  useId,
  useImperativeHandle,
  useRef,
  type ComponentPropsWithoutRef,
  type ReactNode,
  type MouseEvent,
} from "react";

type InputProps = ComponentPropsWithoutRef<"input">;
type TextProps = Omit<
  InputProps,
  "type" | "value" | "defaultValue" | "onChange"
> & {
  value: string;
  onValueChange: (value: string) => void;
};

function focusRowInput(event: MouseEvent<HTMLDivElement>) {
  if (event.target === event.currentTarget)
    event.currentTarget
      .querySelector<HTMLInputElement>(":scope > input")
      ?.focus();
}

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
      <div className="sh-field-row" onMouseDown={focusRowInput}>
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
    <div className="sh-field-row sh-search" onMouseDown={focusRowInput}>
      <Search size={12} aria-hidden="true" />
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
          <X size={12} aria-hidden="true" />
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
      className={`sh-input sh-numeric ${className}`}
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

export const Checkbox = forwardRef<HTMLInputElement, ChoiceProps>(
  function Checkbox({ children, ...props }, ref) {
    return (
      <label className="sh-checkbox">
        <input {...props} ref={ref} type="checkbox" />
        {children}
      </label>
    );
  },
);

export const Switch = forwardRef<HTMLInputElement, ChoiceProps>(function Switch(
  { children, ...props },
  ref,
) {
  return (
    <label className="sh-choice">
      <input {...props} ref={ref} type="checkbox" role="switch" />
      <span aria-hidden="true" />
      {children}
    </label>
  );
});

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
      <Sun size={17} aria-hidden="true" />
      <Moon size={17} aria-hidden="true" />
    </button>
  );
}
