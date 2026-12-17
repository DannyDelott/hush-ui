import { ArrowRight, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export function AnnouncementBanner({
  children,
  action,
  dismissible = true,
  onDismiss,
}: {
  children: string;
  action?: { label: string; href: string };
  dismissible?: boolean;
  onDismiss?: () => void;
}) {
  const [closed, setClosed] = useState(false);
  const [copies, setCopies] = useState(1);
  const viewport = useRef<HTMLDivElement>(null);
  const message = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const box = viewport.current;
    const text = message.current;
    if (!box || !text) return;
    const measure = () => {
      const width = text.getBoundingClientRect().width;
      if (width) {
        box.style.setProperty("--sh-repeat", `-${width}px`);
        setCopies(Math.ceil(box.clientWidth / width));
      }
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(box);
    observer.observe(text);
    return () => observer.disconnect();
  }, [closed]);

  if (closed) return null;
  return (
    <div className="sh-announcement">
      <div ref={viewport} className="sh-announcement-window">
        <div className="sh-announcement-track">
          <span ref={message}>{children}</span>
          {Array.from({ length: copies }, (_, i) => (
            <span key={i} aria-hidden="true">
              {children}
            </span>
          ))}
        </div>
      </div>
      {action && (
        <a href={action.href}>
          {action.label}
          <ArrowRight size={12} aria-hidden />
        </a>
      )}
      {dismissible && (
        <button
          type="button"
          aria-label="Dismiss announcement"
          onClick={() => {
            setClosed(true);
            onDismiss?.();
          }}
        >
          <X size={12} aria-hidden />
        </button>
      )}
    </div>
  );
}
