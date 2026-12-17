import { Check, LoaderCircle } from "lucide-react";
import { useId, type ReactNode } from "react";
import { Heading, Text } from "./typography.js";

type Tone = "neutral" | "success" | "warning" | "error";

export function Alert({
  children,
  tone = "neutral",
  className = "",
  title,
  variant = "tinted",
  icon,
  action,
}: {
  children: ReactNode;
  tone?: Tone;
  title?: string;
  variant?: "tinted" | "panel";
  icon?: ReactNode;
  className?: string;
  action?: ReactNode;
}) {
  return (
    <div
      className={`sh-alert ${className}`}
      data-tone={tone}
      data-variant={variant}
    >
      <div role={tone === "error" ? "alert" : "status"}>
        {title && <strong>{title}</strong>}
        {icon != null ? (
          <div className="sh-alert-message">
            <span aria-hidden="true">{icon}</span>
            {typeof children === "string" ? (
              <Text as="p">{children}</Text>
            ) : (
              children
            )}
          </div>
        ) : (
          children
        )}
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
        {label && (
          <Text variant="caption" as="p" muted>
            {label}
          </Text>
        )}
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
      <LoaderCircle size="100%" aria-hidden="true" />
      <span className="sh-visually-hidden">{label}</span>
    </span>
  );
}

export function Progress({
  label,
  value,
  max = 100,
  variant = "bar",
  size = "md",
}: {
  label: string;
  value?: number;
  max?: number;
  variant?: "bar" | "track" | "ring";
  size?: "md" | "lg";
}) {
  const valid =
    Number.isFinite(max) && max > 0 && value != null && Number.isFinite(value);
  const current = valid ? Math.max(0, Math.min(max, value)) : undefined;
  if (variant !== "ring") {
    return (
      <progress
        className="sh-progress"
        data-variant={variant}
        aria-label={label}
        value={current}
        max={valid ? max : undefined}
      />
    );
  }
  const circumference = 36 * Math.PI;
  const percent = current == null ? undefined : (current / max) * 100;
  return (
    <span
      className="sh-ring"
      data-size={size}
      role="progressbar"
      aria-label={label}
      aria-valuenow={current}
      aria-valuemin={0}
      aria-valuemax={valid ? max : undefined}
    >
      <svg viewBox="0 0 40 40" aria-hidden="true" fill="none" strokeWidth="1.5">
        <circle cx="20" cy="20" r="18" stroke="var(--sh-edge)" />
        <circle
          cx="20"
          cy="20"
          r="18"
          stroke="var(--sh-primary)"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - (percent ?? 25) / 100)}
        />
      </svg>
      {percent != null && (
        <span aria-hidden="true">{Math.round(percent)}%</span>
      )}
    </span>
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
  status: "complete" | "current" | "submitted" | "upcoming" | "error";
  detail?: ReactNode;
};
export function StepList({ steps }: { steps: readonly Step[] }) {
  return (
    <ol className="sh-steps" role="list">
      {steps.map(({ label, status, detail }) => (
        <li
          key={label}
          data-status={status}
          aria-current={status === "current" ? "step" : undefined}
        >
          <span aria-hidden="true">
            {status === "complete" && <Check size={10} />}
            {status === "error" && "!"}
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
