import { useId, type ReactNode } from "react";
import { Heading, Text } from "./typography.js";

type Tone = "neutral" | "success" | "warning" | "error";

export function Alert({
  children,
  tone = "neutral",
  title,
  action,
}: {
  children: ReactNode;
  tone?: Tone;
  title?: string;
  action?: ReactNode;
}) {
  return (
    <div className="sh-alert" data-tone={tone}>
      <div role={tone === "error" ? "alert" : "status"}>
        {title && <strong>{title}</strong>}
        {children}
      </div>
      {action}
    </div>
  );
}

export function NonIdealState({
  title,
  description,
  icon,
  action,
  label,
  variant = "default",
  role = "status",
}: {
  title: string;
  description?: ReactNode;
  icon?: ReactNode;
  action?: ReactNode;
  label?: string;
  variant?: "default" | "card" | "compact";
  role?: "status" | "alert";
}) {
  const id = useId();
  return (
    <section
      className="sh-non-ideal"
      data-variant={variant}
      aria-labelledby={id}
    >
      {icon != null && (
        <span className="sh-non-ideal-icon" aria-hidden="true">
          {icon}
        </span>
      )}
      <div role={role}>
        {label && <Text variant="caption">{label}</Text>}
        <Heading id={id}>{title}</Heading>
        {description != null && (
          <div className="sh-non-ideal-description">{description}</div>
        )}
      </div>
      {action != null && <div className="sh-non-ideal-actions">{action}</div>}
    </section>
  );
}

export function Spinner({
  label = "Loading",
  size = "md",
}: {
  label?: string;
  size?: "sm" | "md" | "lg";
}) {
  return (
    <span role="status" className="sh-spinner" data-size={size}>
      <span className="sh-visually-hidden">{label}</span>
    </span>
  );
}

export function Progress({
  label,
  value,
  max = 100,
  variant = "bar",
}: {
  label: string;
  value?: number;
  max?: number;
  variant?: "bar" | "ring";
}) {
  const valid =
    Number.isFinite(max) && max > 0 && value != null && Number.isFinite(value);
  const current = valid ? Math.max(0, Math.min(max, value)) : undefined;
  if (variant === "bar") {
    return (
      <progress
        className="sh-progress"
        aria-label={label}
        value={current}
        max={valid ? max : undefined}
      />
    );
  }
  return (
    <svg
      className="sh-ring"
      role="progressbar"
      aria-label={label}
      aria-valuenow={current}
      aria-valuemin={0}
      aria-valuemax={valid ? max : undefined}
      viewBox="0 0 40 40"
      fill="none"
      strokeWidth="3"
    >
      <circle cx="20" cy="20" r="17" stroke="var(--sh-edge)" />
      <circle
        cx="20"
        cy="20"
        r="17"
        stroke="currentColor"
        transform="rotate(-90 20 20)"
        pathLength="100"
        strokeDasharray="100"
        strokeDashoffset={current == null ? 75 : 100 - (current / max) * 100}
      />
    </svg>
  );
}

export function StatusDot({
  label,
  tone = "neutral",
}: {
  label: string;
  tone?: Tone;
}) {
  return (
    <span className="sh-status" data-tone={tone}>
      {label}
    </span>
  );
}

type Step = {
  label: string;
  status: "complete" | "current" | "upcoming" | "error";
  detail?: ReactNode;
};
export function StepList({ steps }: { steps: readonly Step[] }) {
  return (
    <ol className="sh-steps" role="list">
      {steps.map(({ label, status, detail }, i) => (
        <li
          key={label}
          data-status={status}
          aria-current={status === "current" ? "step" : undefined}
        >
          <span aria-hidden="true">
            {status === "complete" ? "✓" : status === "error" ? "!" : i + 1}
          </span>
          <div>
            {label}
            <span className="sh-visually-hidden"> ({status})</span>
            {detail != null && <div>{detail}</div>}
          </div>
        </li>
      ))}
    </ol>
  );
}
