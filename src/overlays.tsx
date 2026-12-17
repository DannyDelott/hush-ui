import { X } from "lucide-react";
import {
  cloneElement,
  type ReactElement,
  type Ref,
  type HTMLAttributes,
  useEffect,
  useId,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";
import { Button, IconButton } from "./controls.js";

import { Heading } from "./typography.js";

function DialogRoot({
  open,
  onOpenChange,
  title,
  variant = "modal",
  transitionKey,
  divided = false,
  children,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  transitionKey?: string;
  divided?: boolean;
  variant?: "modal" | "sheet" | "fullscreen";
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const heading = useId();
  const content = useRef<HTMLDivElement>(null);
  const animated = transitionKey !== undefined;
  useEffect(() => {
    const dialog = ref.current!;
    if (!open) return;
    dialog.showModal();
    return () => dialog.close();
  }, [open]);
  useEffect(() => {
    const body = content.current;
    if (!open || !animated || !body) return;
    const frame = body.parentElement!;
    const observer = new ResizeObserver(([entry]) => {
      frame.style.height = entry.contentRect.height + "px";
    });
    observer.observe(body);
    return () => {
      observer.disconnect();
      frame.style.removeProperty("height");
    };
  }, [open, animated]);
  useEffect(() => {
    if (
      !open ||
      transitionKey === undefined ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const motion = content.current?.animate(
      [{ transform: "translateY(2px)" }, { transform: "translateY(0)" }],
      { duration: 180, easing: "ease-out" },
    );
    return () => motion?.cancel();
  }, [open, transitionKey]);

  return (
    <dialog
      className="sh-dialog"
      ref={ref}
      data-variant={variant}
      data-divided={divided || undefined}
      aria-labelledby={heading}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const { left, right, top, bottom } =
          event.currentTarget.getBoundingClientRect();
        if (
          event.clientX < left ||
          event.clientX > right ||
          event.clientY < top ||
          event.clientY > bottom
        )
          onOpenChange(false);
      }}
      onCancel={(event) => {
        event.preventDefault();
        onOpenChange(false);
      }}
      onClose={(event) => {
        if (open && !event.currentTarget.open) onOpenChange(false);
      }}
    >
      <div className="sh-dialog-header">
        <Heading size={divided ? "title" : "sm"} id={heading}>
          {title}
        </Heading>
        <IconButton
          variant="secondary"
          aria-label="Close"
          onClick={() => onOpenChange(false)}
        >
          <X size={divided ? 14 : 18} aria-hidden="true" />
        </IconButton>
      </div>
      <div className="sh-dialog-content">
        {animated ? (
          <div className="sh-dialog-frame">
            <div ref={content}>{children}</div>
          </div>
        ) : (
          children
        )}
      </div>
    </dialog>
  );
}

export const Dialog = Object.assign(DialogRoot, {
  Body({ className = "", ...props }: ComponentPropsWithoutRef<"div">) {
    return <div {...props} className={`sh-dialog-body ${className}`} />;
  },
  Footer({ className = "", ...props }: ComponentPropsWithoutRef<"div">) {
    return <div {...props} className={`sh-dialog-footer ${className}`} />;
  },
});

function useFloatingPanel<T extends HTMLElement = HTMLButtonElement>(
  kind: "tooltip" | "popover" | "menu",
) {
  const id = useId();
  const trigger = useRef<T>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState(false);
  useEffect(() => {
    const box = panel.current!;
    function place() {
      const button = trigger.current;
      if (!button) return;
      const rect = button.getBoundingClientRect();
      const width = box.offsetWidth;
      const tip = kind === "tooltip";
      const margin = tip ? 0 : 16;
      const gap = tip ? 9 : 8;
      const center = rect.left + rect.width / 2;
      const x = tip ? Math.round(center - width / 2) : rect.left;
      const below = rect.bottom + gap;
      const spaceAbove = rect.top - gap - margin;
      const spaceBelow = innerHeight - below - margin;
      const aboveTrigger = tip
        ? spaceAbove >= box.offsetHeight
        : spaceBelow < 180 && spaceAbove > spaceBelow;
      if (!tip) {
        box.style.maxHeight =
          Math.max(0, aboveTrigger ? spaceAbove : spaceBelow) + "px";
        box.toggleAttribute("data-scroll", box.scrollHeight > box.clientHeight);
      }
      const height = box.offsetHeight;
      const above = rect.top - height - gap;
      box.dataset.side = aboveTrigger ? "top" : "bottom";
      const left = Math.max(
        margin,
        Math.min(x, document.documentElement.clientWidth - width - margin),
      );
      box.style.left = left + "px";
      if (tip) {
        const y = aboveTrigger ? above : below;
        box.style.top =
          Math.max(
            margin,
            Math.min(Math.round(y), innerHeight - height - margin),
          ) + "px";
        box.style.setProperty(
          "--sh-arrow-x",
          (x === left ? width / 2 : center - left) + "px",
        );
      } else {
        box.style.top = aboveTrigger ? "auto" : below + "px";
        box.style.bottom = aboveTrigger
          ? innerHeight - rect.top + gap + "px"
          : "auto";
      }
    }
    const observer = new ResizeObserver(place);
    let menuAnchor: DOMRect | undefined;
    function viewportChanged(event: Event) {
      if (event.target instanceof Node && box.contains(event.target)) return;
      if (kind !== "menu") return place();
      const rect = trigger.current?.getBoundingClientRect();
      if (
        event.type === "scroll" &&
        menuAnchor &&
        rect &&
        rect.x === menuAnchor.x &&
        rect.y === menuAnchor.y
      )
        return;
      box.hidePopover();
    }
    function stop() {
      observer.disconnect();
      window.removeEventListener("resize", viewportChanged);
      window.removeEventListener("scroll", viewportChanged, true);
    }
    function prepare() {
      if (!box.matches(":popover-open")) delete box.dataset.side;
    }
    function toggle() {
      const visible = box.matches(":popover-open");
      setExpanded(visible);
      if (!visible) {
        stop();
        return;
      }
      if (kind === "menu")
        menuAnchor = trigger.current?.getBoundingClientRect();
      place();
      observer.observe(box);
      if (trigger.current) observer.observe(trigger.current);
      window.addEventListener("resize", viewportChanged);
      window.addEventListener("scroll", viewportChanged, true);
    }
    box.addEventListener("beforetoggle", prepare);
    box.addEventListener("toggle", toggle);
    return () => {
      stop();
      box.removeEventListener("beforetoggle", prepare);
      box.removeEventListener("toggle", toggle);
    };
  }, [kind]);
  return { id, trigger, panel, expanded };
}

export function Tooltip({
  label,
  children,
}: {
  label: ReactNode;
  children: ReactElement<HTMLAttributes<HTMLElement>>;
}) {
  const { id, trigger, panel, expanded } =
    useFloatingPanel<HTMLElement>("tooltip");
  const props = children.props;
  const wasOpen = useRef(false);
  const timer = useRef<number | undefined>(undefined);
  function show() {
    clearTimeout(timer.current);
    panel.current?.showPopover();
  }
  function hover() {
    clearTimeout(timer.current);
    timer.current = window.setTimeout(show, 200);
  }
  function hide() {
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      if (!trigger.current?.matches(":focus-visible"))
        panel.current?.hidePopover();
    }, 120);
  }
  useEffect(() => {
    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      clearTimeout(timer.current);
      panel.current?.hidePopover();
    }
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("keydown", escape);
      clearTimeout(timer.current);
    };
  }, [panel]);
  useEffect(() => {
    if (!expanded) return;
    function outside(event: PointerEvent) {
      const target = event.target as Node;
      if (trigger.current?.contains(target) || panel.current?.contains(target))
        return;
      clearTimeout(timer.current);
      panel.current?.hidePopover();
    }
    document.addEventListener("pointerdown", outside, true);
    return () => document.removeEventListener("pointerdown", outside, true);
  }, [expanded, panel, trigger]);
  const events: HTMLAttributes<HTMLElement> = {
    "aria-describedby": [props["aria-describedby"], id]
      .filter(Boolean)
      .join(" "),
    onPointerEnter(event) {
      props.onPointerEnter?.(event);
      trigger.current = event.currentTarget;
      if (event.pointerType !== "touch" && !event.defaultPrevented) hover();
    },
    onPointerLeave(event) {
      props.onPointerLeave?.(event);
      if (event.pointerType !== "touch") hide();
    },
    onFocus(event) {
      props.onFocus?.(event);
      trigger.current = event.currentTarget;
      if (!event.defaultPrevented) show();
    },
    onBlur(event) {
      props.onBlur?.(event);
      hide();
    },
    onPointerDown(event) {
      event.stopPropagation();
      props.onPointerDown?.(event);
      wasOpen.current = !!panel.current?.matches(":popover-open");
    },
    onClick(event) {
      event.stopPropagation();
      const dismiss = event.detail
        ? wasOpen.current
        : panel.current?.matches(":popover-open");
      wasOpen.current = false;
      trigger.current = event.currentTarget;
      props.onClick?.(event);
      if (event.defaultPrevented) return;
      if (dismiss) {
        clearTimeout(timer.current);
        panel.current?.hidePopover();
      } else show();
    },
  };
  return (
    <>
      {cloneElement(children, events)}
      <div
        className="sh-floating sh-tooltip"
        id={id}
        role="tooltip"
        ref={panel}
        popover="manual"
        onPointerEnter={show}
        onPointerLeave={hide}
      >
        {label}
        <svg
          className="sh-tooltip-arrow"
          width="10"
          height="5"
          aria-hidden="true"
        >
          <path d="M0 0h10L5 5Z" fill="var(--sh-track)" />
        </svg>
      </div>
    </>
  );
}

type PopoverControl = {
  popoverTarget: string;
  ref: Ref<HTMLButtonElement>;
  className?: string;
  "aria-controls": string;
  "aria-expanded": boolean;
};

export function Popover({
  trigger: content,
  className = "",
  triggerClassName,
  size = "md",
  children,
}: {
  trigger: ReactNode | ((props: PopoverControl) => ReactElement);
  className?: string;
  triggerClassName?: string;
  size?: "md" | "lg";
  children: ReactNode;
}) {
  const { id, trigger, panel, expanded } = useFloatingPanel("popover");
  const control = {
    popoverTarget: id,
    ref: trigger,
    className: triggerClassName,
    "aria-controls": id,
    "aria-expanded": expanded,
  };
  return (
    <>
      {typeof content === "function" ? (
        content(control)
      ) : (
        <Button {...control} variant="secondary">
          {content}
        </Button>
      )}
      <div
        data-size={size}
        className={`sh-floating sh-popover ${className}`}
        id={id}
        ref={panel}
        popover="auto"
      >
        {children}
      </div>
    </>
  );
}

type MenuAction = { label: string; onSelect: () => void; disabled?: boolean };
export function Dropdown({
  trigger: content,
  items,
}: {
  trigger: ReactNode;
  items: readonly MenuAction[];
}) {
  const { id, trigger, panel, expanded } = useFloatingPanel("menu");
  const first = useRef(0);
  function focus(index: number) {
    const box = panel.current!;
    const enabled = box.querySelectorAll<HTMLButtonElement>("button:enabled");
    if (!enabled.length) {
      box.focus();
      return;
    }
    const item = enabled[(index + enabled.length) % enabled.length];
    item.focus({ preventScroll: true });
    item.scrollIntoView({ block: "nearest" });
  }
  useEffect(() => {
    if (expanded) focus(first.current);
    first.current = 0;
  }, [expanded]);
  return (
    <>
      <Button
        id={id + "-trigger"}
        ref={trigger}
        variant="secondary"
        popoverTarget={id}
        aria-haspopup="menu"
        aria-controls={id}
        aria-expanded={expanded}
        onKeyDown={(event) => {
          if (!["ArrowDown", "ArrowUp"].includes(event.key)) return;
          event.preventDefault();
          first.current = event.key === "ArrowUp" ? -1 : 0;
          panel.current?.showPopover();
        }}
      >
        {content}
      </Button>
      <div
        id={id}
        className="sh-floating sh-menu"
        popover="auto"
        ref={panel}
        role="menu"
        tabIndex={-1}
        aria-labelledby={id + "-trigger"}
        onBlur={(event) => {
          if (
            event.relatedTarget &&
            !event.currentTarget.contains(event.relatedTarget) &&
            event.relatedTarget !== trigger.current
          )
            panel.current?.hidePopover();
        }}
        onKeyDown={(event) => {
          const enabled = Array.from(
            event.currentTarget.querySelectorAll("button:enabled"),
          );
          const active = enabled.indexOf(document.activeElement!);
          const keys: Record<string, number> = {
            Home: 0,
            End: -1,
            ArrowDown: active + 1,
            ArrowUp: active - 1,
          };
          if (event.key === "Escape" || event.key === "Tab") {
            if (event.key === "Escape") event.preventDefault();
            panel.current?.hidePopover();
            trigger.current?.focus();
          } else if (Object.hasOwn(keys, event.key)) {
            event.preventDefault();
            focus(keys[event.key]);
          }
        }}
      >
        {items.map((item) => (
          <button
            key={item.label}
            type="button"
            role="menuitem"
            tabIndex={-1}
            disabled={item.disabled}
            onClick={() => {
              panel.current?.hidePopover();
              trigger.current?.focus();
              item.onSelect();
            }}
          >
            {item.label}
          </button>
        ))}
      </div>
    </>
  );
}
