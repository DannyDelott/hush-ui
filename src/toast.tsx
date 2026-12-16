import { Check, CircleAlert, CircleX, LoaderCircle, X } from "lucide-react";
import { Children, useEffect, useRef, useState, type ReactNode } from "react";

type Tone = "neutral" | "progress" | "success" | "warning" | "error";

function Indicator({ tone }: { tone: Tone }) {
  if (tone === "neutral") return null;
  const Icon = {
    progress: LoaderCircle,
    success: Check,
    warning: CircleAlert,
    error: CircleX,
  }[tone];
  return <Icon size={18} aria-hidden="true" />;
}

function Dismiss({
  onDismiss,
  duration,
}: {
  onDismiss: () => void;
  duration?: number;
}) {
  const latest = useRef(onDismiss);
  useEffect(() => {
    latest.current = onDismiss;
  }, [onDismiss]);
  const timed =
    duration !== undefined && Number.isFinite(duration) && duration > 0;
  useEffect(() => {
    if (!timed) return;
    const timer = setTimeout(() => latest.current(), duration);
    return () => clearTimeout(timer);
  }, [duration, timed]);
  return (
    <button
      className="sh-toast-dismiss"
      type="button"
      aria-label="Dismiss"
      onClick={onDismiss}
    >
      {timed && (
        <svg
          key={duration}
          width="24"
          height="24"
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
        >
          <circle
            cx="12"
            cy="12"
            r="11"
            pathLength="1"
            strokeDasharray="1"
            transform="rotate(-90 12 12)"
          >
            <animate
              attributeName="stroke-dashoffset"
              from="0"
              to="1"
              dur={duration + "ms"}
              fill="freeze"
            />
          </circle>
        </svg>
      )}
      <X size={13} aria-hidden="true" />
    </button>
  );
}

function Message({
  children,
  tone = "neutral",
  action,
  details,
  onDismiss,
  duration,
}: {
  children: ReactNode;
  tone?: Tone;
  action?: ReactNode;
  details?: ReactNode;
  onDismiss?: () => void;
  duration?: number;
}) {
  return (
    <div className="sh-toast" data-tone={tone}>
      <Indicator tone={tone} />
      <div className="sh-toast-body">
        <div role={tone === "error" ? "alert" : "status"}>{children}</div>
        {(action != null || details != null) && (
          <div className="sh-toast-actions">
            {action != null && <span>{action}</span>}
            {details}
          </div>
        )}
      </div>
      {onDismiss && <Dismiss onDismiss={onDismiss} duration={duration} />}
    </div>
  );
}

function Stack({ children }: { children: ReactNode }) {
  const count = Children.toArray(children).length;
  const [expanded, setExpanded] = useState(false);
  const collapsed = count > 1 && !expanded;
  if (!count) return null;
  return (
    <div
      className="sh-toast-stack"
      data-collapsed={collapsed}
      data-layers={Math.min(3, count)}
    >
      <div className="sh-toast-list">{children}</div>
      {count > 1 && (
        <button
          type="button"
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
        >
          {collapsed
            ? "Show all " + count + " notifications"
            : "Collapse notifications"}
        </button>
      )}
    </div>
  );
}

export const Toast = Object.assign(Message, { Stack });
