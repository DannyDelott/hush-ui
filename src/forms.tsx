import { focusField } from "./field-focus.js";
import { decimalText, validatePrecision } from "./decimal.js";
import { Moon, Sun, X, Search } from "lucide-react";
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
      <div className="sh-field-row" onClick={focusField}>
        {leading}
        <input
          {...props}
          data-sh-field=""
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
    <div className="sh-field-row sh-search" onClick={focusField}>
      <Search size={12} aria-hidden="true" />
      <input
        placeholder="Search"
        {...props}
        data-sh-field=""
        ref={input}
        type="search"
        value={value}
        onChange={(event) => onValueChange(event.currentTarget.value)}
      />
      <button
        disabled={!value || props.disabled || props.readOnly}
        aria-hidden={!value || props.disabled || props.readOnly}
        onMouseDown={(event) => event.preventDefault()}
        type="button"
        aria-label={clearLabel}
        onClick={() => {
          input.current?.focus();
          onValueChange("");
        }}
      >
        <X size={12} aria-hidden="true" />
      </button>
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
  validatePrecision(precision);
  return (
    <input
      {...props}
      ref={ref}
      className={`sh-input sh-numeric ${className}`}
      type="text"
      inputMode={precision === 0 ? "numeric" : "decimal"}
      value={value}
      onChange={(event) => {
        const next = decimalText(event.currentTarget.value, precision);
        if (next !== undefined) onValueChange(next);
      }}
    />
  );
});

type ChoiceProps = Omit<InputProps, "type" | "role"> & { children: ReactNode };

export const Checkbox = forwardRef<
  HTMLInputElement,
  ChoiceProps & { align?: "top" | "center" }
>(function Checkbox({ align = "top", children, ...props }, ref) {
  return (
    <label className="sh-checkbox" data-align={align}>
      <input {...props} ref={ref} type="checkbox" />
      {children}
    </label>
  );
});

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
    pressed?: boolean;
    onPressedChange?: (pressed: boolean) => void;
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
        if (!event.defaultPrevented && pressed !== undefined)
          onPressedChange?.(!pressed);
      }}
    />
  );
});

type ThemeMode = "light" | "dark";

export function ThemeSwitch({
  mode,
  size = "md",
  onModeChange,
}: {
  mode: ThemeMode;
  size?: "sm" | "md";
  onModeChange: (mode: ThemeMode) => void;
}) {
  const next = mode === "dark" ? "light" : "dark";
  return (
    <button
      type="button"
      className="sh-theme-switch"
      data-size={size}
      data-mode={mode}
      role="switch"
      aria-label="Dark mode"
      aria-checked={mode === "dark"}
      title={`Switch to ${next} mode`}
      onClick={() => onModeChange(next)}
    >
      <Sun size={17} aria-hidden="true" />
      <Moon size={17} aria-hidden="true" />
    </button>
  );
}
