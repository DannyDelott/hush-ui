import {
  forwardRef,
  useId,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";
import { useSelectionIndicator } from "./selection.js";

type Box = ComponentPropsWithoutRef<"div">;
type Field = ComponentPropsWithoutRef<"input">;
type ActionVariant = "primary" | "secondary" | "ghost" | "accent" | "danger";
type ButtonStyle = {
  variant?: ActionVariant | "inline" | "help";
  size?: "sm" | "md" | "lg" | "xl";
  fullWidth?: boolean;
};
type Action = ComponentPropsWithoutRef<"button"> & ButtonStyle;

export function Theme({
  mode = "dark",
  className = "",
  ...props
}: Box & { mode?: "light" | "dark" }) {
  return (
    <div className={`sh-theme ${className}`} data-mode={mode} {...props} />
  );
}

type IconVariant = "reverse" | "settings" | "clear" | "info";
type IconAction = Omit<Action, "variant" | "fullWidth"> & {
  "aria-label": string;
  variant?: ActionVariant | IconVariant;
};

const ActionControl = forwardRef<
  HTMLButtonElement,
  Omit<Action, "variant"> & {
    iconOnly?: boolean;
    variant?: Action["variant"] | IconVariant;
  }
>(function ActionControl(
  {
    iconOnly,
    fullWidth,
    variant = "primary",
    size = "lg",
    className = "",
    type = "button",
    ...props
  },
  ref,
) {
  const style =
    variant === "info"
      ? "sh-info"
      : iconOnly
        ? "sh-button sh-icon"
        : "sh-button";
  return (
    <button
      {...props}
      type={type}
      ref={ref}
      className={`${style} ${className}`}
      data-full-width={fullWidth || undefined}
      data-variant={variant}
      data-size={size}
    />
  );
});

const ButtonRoot = forwardRef<HTMLButtonElement, Action>(
  function Button(props, ref) {
    return <ActionControl {...props} ref={ref} />;
  },
);

const ButtonLink = forwardRef<
  HTMLAnchorElement,
  ComponentPropsWithoutRef<"a"> & ButtonStyle & { href: string }
>(function ButtonLink(
  { variant = "primary", size = "lg", fullWidth, className = "", ...props },
  ref,
) {
  return (
    <a
      {...props}
      ref={ref}
      className={`sh-button ${className}`}
      data-full-width={fullWidth || undefined}
      data-variant={variant}
      data-size={size}
    />
  );
});

export const Button = Object.assign(ButtonRoot, { Link: ButtonLink });

export const IconButton = forwardRef<HTMLButtonElement, IconAction>(
  function IconButton(props, ref) {
    return <ActionControl {...props} iconOnly ref={ref} />;
  },
);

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

export const Input = forwardRef<
  HTMLInputElement,
  Field & { variant?: "default" | "compact" | "code" }
>(function Input({ className = "", variant = "default", ...props }, ref) {
  return (
    <input
      data-variant={variant}
      {...props}
      ref={ref}
      className={`sh-input ${className}`}
    />
  );
});

export function RadioGroup({
  label,
  options,
  value,
  onChange,
  disabled = false,
  fullWidth = false,
  variant = "default",
  name,
}: {
  label: string;
  options: readonly { value: string; label: string; disabled?: boolean }[];
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  fullWidth?: boolean;
  variant?: "default" | "subtle";
  name?: string;
}) {
  const uid = useId();
  const group = useSelectionIndicator(value, "input:checked + span > i");
  return (
    <div
      ref={group}
      data-full-width={fullWidth || undefined}
      data-variant={variant}
      role="radiogroup"
      aria-label={label}
      className="sh-group"
    >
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

export function Skeleton({
  className = "",
  shape = "pill",
  ...props
}: Box & { shape?: "pill" | "circle" | "line" | "value" }) {
  return (
    <div
      {...props}
      aria-hidden="true"
      data-shape={shape}
      className={`sh-skeleton ${className}`}
    />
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
