import { focusField } from "./field-focus.js";
import type { ReactElement, ReactNode } from "react";

export function FixedLayout({
  asset,
  icon,
  balance,
  input,
  hint,
  invalid,
}: {
  label: string;
  asset: ReactNode;
  icon?: ReactNode;
  balance?: ReactNode;
  input: ReactElement<{ id?: string }>;
  hint?: ReactNode;
  invalid?: boolean;
}) {
  const { id } = input.props;
  return (
    <div className="sh-fixed" onClick={focusField}>
      <div>
        <label htmlFor={id}>
          {icon != null && <span aria-hidden="true">{icon}</span>}
          <span>{asset}</span>
        </label>
        {balance}
      </div>
      {input}
      {hint != null && (
        <div id={id + "-hint"} role={invalid ? "alert" : undefined}>
          {hint}
        </div>
      )}
    </div>
  );
}
