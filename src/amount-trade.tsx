import type { ComponentPropsWithoutRef, ReactElement, ReactNode } from "react";

export function AmountPresets({
  onSelect,
  disabled,
}: {
  onSelect: (percent: number) => void;
  disabled?: boolean;
}) {
  return (
    <div className="sh-amount-presets">
      {[25, 50, 75, 100].map((percent) => (
        <button
          key={percent}
          type="button"
          className="sh-chip"
          disabled={disabled}
          onClick={() => onSelect(percent)}
        >
          {percent === 100 ? "Max" : percent + "%"}
        </button>
      ))}
    </div>
  );
}

export function TradeLayout({
  variant,
  label,
  asset,
  input,
  icon,
  presets,
  active = true,
  hint,
  tone = "default",
}: {
  variant: "centered" | "total";
  label: string;
  asset: ReactNode;
  input: ReactElement<ComponentPropsWithoutRef<"input">>;
  icon?: ReactNode;
  presets?: ReactNode;
  active?: boolean;
  hint?: ReactNode;
  tone?: "default" | "success" | "error";
}) {
  const caption = (
    <label key={label} htmlFor={input.props.id}>
      {label}
    </label>
  );
  return (
    <div
      className="sh-amount-trade"
      data-variant={variant}
      data-tone={tone}
      onClick={(event) => {
        if (
          event.defaultPrevented ||
          !(event.target instanceof Element) ||
          event.target.closest(
            "a,button,input,label,select,textarea,[role=button],.sh-amount-note",
          )
        )
          return;
        event.currentTarget
          .querySelector<HTMLInputElement>("input:enabled:not([readonly])")
          ?.focus({ preventScroll: true });
      }}
    >
      {hint != null && (
        <div className="sh-amount-note" id={input.props.id + "-hint"}>
          {hint}
        </div>
      )}
      {variant === "centered" ? (
        <div className="sh-centered">
          {caption}
          <div data-scale-container="">
            {input}
            <span>{asset}</span>
          </div>
        </div>
      ) : (
        <div className="sh-total">
          {icon}
          <div>
            <span>{asset}</span>
            {caption}
          </div>
          {input}
        </div>
      )}
      {presets != null && (
        <div
          className="sh-preset-panel"
          aria-hidden={!active}
          ref={(node) => {
            if (node) node.inert = !active || !!input.props.disabled;
          }}
          data-open={active}
        >
          <div>{presets}</div>
        </div>
      )}
    </div>
  );
}
