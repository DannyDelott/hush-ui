import { Check, CircleAlert, CircleX, LoaderCircle, X } from "lucide-react";
import {
  Children,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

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

function useStackMotion() {
  const layer = useRef<HTMLDivElement>(null);
  const previous = useRef(new Map<HTMLElement, number>());
  useLayoutEffect(() => {
    const exits = layer.current;
    if (
      !exits ||
      !exits.animate ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      previous.current.clear();
      return;
    }
    const list = exits.parentElement!;
    const easing = getComputedStyle(list).getPropertyValue("--sh-toast-spring");
    if (!easing) return;
    const options = { duration: 340, easing };
    const positions = new Map<HTMLElement, number>();
    for (const card of list.querySelectorAll<HTMLElement>(":scope > .sh-toast"))
      positions.set(card, card.offsetTop);
    for (const [card, top] of previous.current) {
      if (!positions.has(card)) {
        card.inert = true;
        card.style.top = top + "px";
        exits.append(card);
        const exit = card.animate(
          [
            { opacity: 1, translate: "0 0" },
            { opacity: 0, translate: "0 12px" },
          ],
          options,
        );
        exit.onfinish = exit.oncancel = () => card.remove();
      } else if (top !== card.offsetTop) {
        card.animate(
          [{ translate: `0 ${top - card.offsetTop}px` }, { translate: "0 0" }],
          options,
        );
      }
    }
    previous.current = positions;
  });
  return layer;
}

function Stack({ children }: { children: ReactNode }) {
  const count = Children.toArray(children).length;
  const [expanded, setExpanded] = useState(false);
  const stack = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const collapsed = count > 1 && !expanded;
  const layer = useStackMotion();
  useEffect(() => {
    if (!expanded) return;
    if (count < 2) {
      setExpanded(false);
      stack.current?.querySelector<HTMLElement>("button, a[href]")?.focus({
        preventScroll: true,
      });
      return;
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      if (document.querySelector(":modal, [aria-modal='true']:not([hidden])"))
        return;
      setExpanded(false);
      toggle.current?.focus({ preventScroll: true });
    }
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [count, expanded]);
  if (!count) return null;
  return (
    <div
      ref={stack}
      className="sh-toast-stack"
      data-collapsed={collapsed}
      data-layers={Math.min(3, count)}
    >
      <div className="sh-toast-list">
        {expanded && count > 1 && (
          <div className="sh-toast-exits" ref={layer} aria-hidden="true" />
        )}
        {children}
      </div>
      {count > 1 && (
        <button
          type="button"
          ref={toggle}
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
