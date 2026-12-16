import { Children, useEffect, useRef, useState, type ReactNode } from "react";
import { Spinner } from "./feedback.js";

type Tone = "neutral" | "progress" | "success" | "warning" | "error";

function Indicator({ tone }: { tone: Tone }) {
  if (tone === "neutral") return null;
  if (tone === "progress")
    return (
      <span aria-hidden="true">
        <Spinner size="sm" />
      </span>
    );
  return (
    <svg
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {tone === "success" ? (
        <path d="m2.5 8 3.5 3.5 7.5-7.5" />
      ) : tone === "error" ? (
        <>
          <circle cx="8" cy="8" r="6.5" />
          <path d="m6 6 4 4m0-4-4 4" />
        </>
      ) : (
        <path d="M8 1.5 15 14H1L8 1.5Zm0 4.5v3m0 2.5v.1" />
      )}
    </svg>
  );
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
      <svg
        width="12"
        height="12"
        viewBox="0 0 12 12"
        stroke="currentColor"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <path d="m3 3 6 6m0-6-6 6" />
      </svg>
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
