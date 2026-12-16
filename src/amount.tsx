import {
  forwardRef,
  useId,
  useRef,
  useImperativeHandle,
  useState,
  useLayoutEffect,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";
import { FixedLayout } from "./amount-fixed.js";
import { TradeLayout } from "./amount-trade.js";
import { decimalText, validatePrecision } from "./decimal.js";

type AmountProps = Omit<
  ComponentPropsWithoutRef<"input">,
  "type" | "value" | "defaultValue" | "inputMode"
> & {
  variant?: "default" | "output" | "fixed" | "centered" | "total";
  label: string;
  asset: ReactNode;
  value?: string;
  defaultValue?: string;
  hint?: ReactNode;
  balance?: ReactNode;
  balanceHint?: ReactNode;
  icon?: ReactNode;
  presets?: ReactNode;
  active?: boolean;
  tone?: "default" | "success" | "error";
  precision?: number;
  groupDigits?: boolean;
};

function group(text: string) {
  if (!/^\d+(\.\d*)?$/.test(text)) return text;
  const [whole, fraction] = text.split(".");
  return (
    whole.replace(/\B(?=(\d{3})+(?!\d))/g, ",") +
    (fraction === undefined ? "" : "." + fraction)
  );
}

export const AmountInput = forwardRef<HTMLInputElement, AmountProps>(
  function AmountInput(
    {
      variant = "default",
      label,
      asset,
      value,
      defaultValue = "",
      hint,
      balance,
      balanceHint,
      icon,
      presets,
      active,
      tone,
      precision,
      groupDigits = false,
      id,
      onChange,
      onFocus,
      onBlur,
      name,
      ...props
    },
    ref,
  ) {
    validatePrecision(precision);
    const uid = useId();
    const fieldId = id ?? uid;
    const [raw, setRaw] = useState(defaultValue);
    const [editing, setEditing] = useState(false);
    const current = value ?? raw;
    const display = groupDigits && !editing ? group(current) : current;
    const trade = variant === "centered" || variant === "total";
    const selection = useRef<[number, number] | null>(null);
    const field = useRef<HTMLInputElement>(null);
    useImperativeHandle(ref, () => field.current!, [variant]);
    useLayoutEffect(() => {
      if (editing && selection.current) {
        field.current?.setSelectionRange(...selection.current);
        selection.current = null;
      }
    }, [editing]);
    useLayoutEffect(() => {
      const el = field.current!;
      const box = el.closest<HTMLElement>("[data-scale-container]") ?? el;
      const desktop = window.matchMedia("(min-width: 800px)");
      function fit() {
        box.style.removeProperty("--sh-amount-size");
        if (!box.clientWidth || !el.value || (trade && !desktop.matches))
          return;
        const css = getComputedStyle(box);
        const pad = parseFloat(css.paddingLeft) + parseFloat(css.paddingRight);
        const width = box.clientWidth - pad;
        const textWidth = el.scrollWidth - pad;
        const base = parseFloat(css.fontSize);
        const min = parseFloat(css.getPropertyValue("--sh-unit")) || 16;
        const tickerWidth = box === el ? 0 : width - el.clientWidth;
        if (textWidth + tickerWidth <= width) return;
        const fitSize = (extra: number) =>
          Math.max(min, Math.floor((base * width) / (textWidth + extra)));
        const size = fitSize(tickerWidth);
        const adjusted = tickerWidth
          ? fitSize((tickerWidth * size) / base)
          : size;
        box.style.setProperty("--sh-amount-size", adjusted + "px");
      }
      fit();
      let lastWidth = box.clientWidth;
      const observer = new ResizeObserver(() => {
        if (lastWidth !== box.clientWidth) {
          lastWidth = box.clientWidth;
          fit();
        }
      });
      observer.observe(box);
      desktop.addEventListener("change", fit);
      document.fonts.addEventListener("loadingdone", fit);
      return () => {
        observer.disconnect();
        desktop.removeEventListener("change", fit);
        document.fonts.removeEventListener("loadingdone", fit);
      };
    }, [display, variant, trade, editing]);
    useLayoutEffect(() => {
      const form = field.current?.form;
      if (!form || value !== undefined) return;
      function reset(event: Event) {
        queueMicrotask(() => {
          if (!event.defaultPrevented) setRaw(defaultValue);
        });
      }
      form.addEventListener("reset", reset);
      return () => form.removeEventListener("reset", reset);
    }, [defaultValue, value, variant, props.form]);
    const input = (
      <input
        placeholder={trade ? "0.00" : "0"}
        aria-label={trade || variant === "fixed" ? label : undefined}
        {...props}
        name={groupDigits ? undefined : name}
        ref={field}
        type="text"
        inputMode={precision === 0 ? "numeric" : "decimal"}
        id={fieldId}
        value={display}
        onFocus={(e) => {
          if (groupDigits) {
            const el = e.currentTarget;
            if (display !== current) {
              const offset = (i: number | null) =>
                display.slice(0, i ?? 0).replaceAll(",", "").length;
              selection.current =
                el.selectionEnd === 0
                  ? [0, current.length]
                  : [offset(el.selectionStart), offset(el.selectionEnd)];
            }
            setEditing(true);
          }
          onFocus?.(e);
        }}
        onBlur={(e) => {
          if (groupDigits) setEditing(false);
          onBlur?.(e);
        }}
        onChange={(e) => {
          const text = e.currentTarget.value;
          const next =
            precision === undefined ? text : decimalText(text, precision);
          if (next === undefined) return;
          if (next !== text) e.currentTarget.value = next;
          if (value === undefined) setRaw(next);
          onChange?.(e);
        }}
        aria-describedby={
          [
            props["aria-describedby"],
            hint != null && fieldId + "-hint",
            balanceHint != null &&
              !trade &&
              variant !== "fixed" &&
              fieldId + "-balance-hint",
          ]
            .filter(Boolean)
            .join(" ") || undefined
        }
      />
    );
    const meta = balance != null || balanceHint != null;
    const note = hint != null && <span id={fieldId + "-hint"}>{hint}</span>;
    return (
      <>
        {trade ? (
          <TradeLayout
            {...{
              variant,
              label,
              asset,
              icon,
              input,
              hint,
              active,
              tone,
              presets,
            }}
          />
        ) : variant === "fixed" ? (
          <FixedLayout
            {...{ label, asset, icon, input, balance, hint }}
            invalid={
              !!props["aria-invalid"] && props["aria-invalid"] !== "false"
            }
          />
        ) : (
          <div
            className="sh-amount"
            data-variant={variant}
            onClick={(e) => {
              if (
                !props.readOnly &&
                !e.defaultPrevented &&
                !(e.target as Element).closest(
                  "a,button,input,label,select,textarea,[role=button],.sh-amount-balance-value",
                )
              )
                field.current?.focus();
            }}
          >
            <label htmlFor={fieldId}>{label}</label>
            <div className="sh-amount-row">
              {input}
              <span>{asset}</span>
            </div>
            {meta ? (
              <div className="sh-amount-meta">
                {note}
                <div className="sh-amount-balance">
                  {balance}
                  {balanceHint != null && (
                    <span id={fieldId + "-balance-hint"}>{balanceHint}</span>
                  )}
                </div>
              </div>
            ) : (
              note
            )}
          </div>
        )}
        {name && groupDigits && (
          <input
            type="hidden"
            name={name}
            form={props.form}
            disabled={props.disabled}
            value={current}
          />
        )}
      </>
    );
  },
);
