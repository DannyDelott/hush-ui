import { IconButton } from "./controls.js";
import { focusField } from "./field-focus.js";
import { decimalText, validatePrecision } from "./decimal.js";
import { ChevronDown, Moon, Sun, X, Search } from "lucide-react";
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
    variant?: "default" | "code";
    label: ReactNode;
    hint?: ReactNode;
    error?: ReactNode;
    leading?: ReactNode;
    trailing?: ReactNode;
  }
>(function Field(
  {
    label,
    hint,
    error,
    leading,
    trailing,
    id,
    variant = "default",
    className = "",
    ...props
  },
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
          data-variant={variant}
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
  TextProps & { clearLabel?: string; variant?: "default" | "field" | "picker" }
>(function SearchInput(
  {
    value,
    onValueChange,
    clearLabel = "Clear search",
    variant = "default",
    ...props
  },
  ref,
) {
  const input = useRef<HTMLInputElement>(null);
  useImperativeHandle(ref, () => input.current!, []);
  return (
    <div
      className="sh-field-row sh-search"
      data-variant={variant}
      onClick={focusField}
    >
      <Search
        size={variant === "field" ? 18 : variant === "picker" ? 14 : 12}
        aria-hidden="true"
      />
      <input
        placeholder="Search"
        {...props}
        data-sh-field=""
        ref={input}
        type="search"
        value={value}
        onChange={(event) => onValueChange(event.currentTarget.value)}
      />
      {variant !== "picker" && (
        <IconButton
          variant="clear"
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
        </IconButton>
      )}
    </div>
  );
});

export const Select = forwardRef<
  HTMLSelectElement,
  Omit<ComponentPropsWithoutRef<"select">, "multiple" | "size">
>(function Select({ className = "", ...props }, ref) {
  return (
    <span className="sh-select-field" dir={props.dir}>
      <select {...props} className={`sh-select ${className}`} ref={ref} />
      <ChevronDown size={14} aria-hidden="true" />
    </span>
  );
});

export const NumericInput = forwardRef<
  HTMLInputElement,
  Omit<TextProps, "inputMode"> & {
    precision?: number;
    variant?: "default" | "price" | "percent" | "bound";
    leading?: ReactNode;
    trailing?: ReactNode;
  }
>(function NumericInput(
  {
    value,
    onValueChange,
    precision,
    variant = "default",
    leading,
    trailing = variant === "percent" ? "%" : undefined,
    className = "",
    ...props
  },
  ref,
) {
  validatePrecision(precision);
  const standalone =
    variant === "default" && leading == null && trailing == null;
  const input = (
    <input
      {...props}
      ref={ref}
      className={`${standalone ? "sh-input sh-numeric" : "sh-number-field-value"} ${className}`}
      type="text"
      inputMode={precision === 0 ? "numeric" : "decimal"}
      value={value}
      onChange={(event) => {
        const next = decimalText(event.currentTarget.value, precision);
        if (next !== undefined) onValueChange(next);
      }}
    />
  );
  if (standalone) return input;
  return (
    <label className="sh-number-field" data-variant={variant}>
      {leading != null && <span>{leading}</span>}
      {input}
      {trailing != null && <span aria-hidden="true">{trailing}</span>}
    </label>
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

const ChipButton = forwardRef<
  HTMLButtonElement,
  Omit<ComponentPropsWithoutRef<"button">, "type" | "aria-pressed"> & {
    size?: "sm" | "md" | "lg";
    variant?: "default" | "compact";
    pressed?: boolean;
    onPressedChange?: (pressed: boolean) => void;
  }
>(function Chip(
  {
    variant = "default",
    size = "sm",
    pressed,
    onPressedChange,
    className = "",
    onClick,
    ...props
  },
  ref,
) {
  return (
    <button
      {...props}
      ref={ref}
      className={`sh-chip ${className}`}
      type="button"
      data-size={size}
      data-variant={variant}
      aria-pressed={pressed}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented && pressed !== undefined)
          onPressedChange?.(!pressed);
      }}
    />
  );
});

function ChipLabel({
  tone = "neutral",
  className = "",
  ...props
}: ComponentPropsWithoutRef<"span"> & {
  tone?: "neutral" | "success" | "error";
}) {
  return (
    <span {...props} data-tone={tone} className={`sh-chip ${className}`} />
  );
}
export const Chip = Object.assign(ChipButton, { Label: ChipLabel });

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
