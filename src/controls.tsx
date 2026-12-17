import {
  forwardRef,
  useId,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";
import { useSelectionIndicator } from "./selection.js";

type Box = ComponentPropsWithoutRef<"div">;
type Field = ComponentPropsWithoutRef<"input">;
type Action = ComponentPropsWithoutRef<"button"> & {
  variant?: "primary" | "secondary" | "ghost" | "accent" | "danger";
  size?: "sm" | "md" | "lg" | "xl";
};

export function Theme({
  mode = "dark",
  className = "",
  ...props
}: Box & { mode?: "light" | "dark" }) {
  return (
    <div className={`sh-theme ${className}`} data-mode={mode} {...props} />
  );
}

export const Button = forwardRef<HTMLButtonElement, Action>(function Button(
  {
    variant = "primary",
    size = "lg",
    className = "",
    type = "button",
    ...props
  },
  ref,
) {
  return (
    <button
      {...props}
      type={type}
      ref={ref}
      className={`sh-button ${className}`}
      data-variant={variant}
      data-size={size}
    />
  );
});

export const IconButton = forwardRef<
  HTMLButtonElement,
  Action & { "aria-label": string }
>(function IconButton({ className = "", ...props }, ref) {
  return <Button {...props} ref={ref} className={`sh-icon ${className}`} />;
});

export function Badge({
  tone = "neutral",
  className = "",
  ...props
}: ComponentPropsWithoutRef<"span"> & {
  tone?: "neutral" | "success" | "warning" | "error";
}) {
  return (
    <span {...props} className={`sh-badge ${className}`} data-tone={tone} />
  );
}

export const Input = forwardRef<HTMLInputElement, Field>(function Input(
  { className = "", ...props },
  ref,
) {
  return <input {...props} ref={ref} className={`sh-input ${className}`} />;
});

export function RadioGroup({
  label,
  options,
  value,
  onChange,
  disabled = false,
  name,
}: {
  label: string;
  options: readonly { value: string; label: string; disabled?: boolean }[];
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  name?: string;
}) {
  const uid = useId();
  const group = useSelectionIndicator(value, "input:checked + span > i");
  return (
    <div ref={group} role="radiogroup" aria-label={label} className="sh-group">
      {options.map((option) => (
        <label key={option.value}>
          <input
            type="radio"
            name={name ?? uid}
            value={option.value}
            checked={option.value === value}
            onChange={() => onChange(option.value)}
            disabled={disabled || option.disabled}
          />
          <span>
            <i aria-hidden="true" />
            {option.label}
          </span>
        </label>
      ))}
    </div>
  );
}

export function Skeleton({ className = "", ...props }: Box) {
  return (
    <div {...props} aria-hidden="true" className={`sh-skeleton ${className}`} />
  );
}

export const AssetButton = forwardRef<
  HTMLButtonElement,
  ComponentPropsWithoutRef<"button"> & {
    icon?: ReactNode;
    empty?: boolean;
    showChevron?: boolean;
  }
>(function AssetButton(
  {
    className = "",
    type = "button",
    icon,
    empty = false,
    showChevron = true,
    children,
    ...props
  },
  ref,
) {
  return (
    <button
      {...props}
      type={type}
      ref={ref}
      onClick={(event) => {
        if (props["aria-haspopup"] === "dialog")
          event.currentTarget.focus({ preventScroll: true });
        props.onClick?.(event);
      }}
      className={`sh-asset ${className}`}
      data-empty={empty || undefined}
      data-chevron={showChevron}
    >
      {icon != null && (
        <span className="sh-asset-icon" aria-hidden="true">
          {icon}
        </span>
      )}
      <span>{children}</span>
      {showChevron && (
        <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
          <path
            d="M3.5 5.25 7 8.75 10.5 5.25"
            stroke="currentColor"
            strokeWidth="1.167"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      )}
    </button>
  );
});
