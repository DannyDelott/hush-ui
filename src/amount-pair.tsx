import { ArrowUpDown, Plus } from "lucide-react";
import { IconButton } from "./controls.js";
import { Tooltip } from "./overlays.js";
import {
  Children,
  type ComponentPropsWithoutRef,
  type MouseEventHandler,
  type ReactNode,
} from "react";

type PairProps = ComponentPropsWithoutRef<"div"> &
  (
    | { join: "plus"; onReverse?: never; reverseLabel?: never }
    | {
        join: "reverse";
        onReverse: MouseEventHandler<HTMLButtonElement>;
        reverseLabel?: string;
      }
  );

export function AmountPair({
  children,
  className = "",
  join,
  onReverse,
  reverseLabel = "Reverse amounts",
  ...props
}: PairProps) {
  const [first, ...rest] = Children.toArray(children);
  return (
    <div {...props} className={`sh-amount-pair ${className}`} data-join={join}>
      {first}
      {join === "reverse" ? (
        <div className="sh-amount-reverse">
          <IconButton
            variant="reverse"
            aria-label={reverseLabel}
            onClick={onReverse}
          >
            <ArrowUpDown size={15} aria-hidden="true" />
          </IconButton>
        </div>
      ) : (
        <div className="sh-amount-plus" aria-hidden="true">
          <Plus />
        </div>
      )}
      {rest}
    </div>
  );
}

type BalanceProps = Pick<
  ComponentPropsWithoutRef<"button">,
  "className" | "title" | "aria-label" | "aria-describedby"
> & {
  children: ReactNode;
  icon?: ReactNode;
  tooltip?: ReactNode;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  disabled?: boolean;
};

export function AmountBalance({
  icon,
  tooltip,
  children,
  onClick,
  disabled,
  className = "",
  ...props
}: BalanceProps) {
  const style = `sh-amount-balance-value ${className}`;
  const content = (
    <>
      {icon}
      <span>{children}</span>
    </>
  );
  const target = onClick ? (
    <button
      {...props}
      className={style}
      type="button"
      disabled={disabled}
      onClick={onClick}
    >
      {content}
    </button>
  ) : (
    <span {...props} className={style}>
      {content}
    </span>
  );
  return tooltip == null ? (
    target
  ) : (
    <Tooltip key={onClick ? "button" : "span"} label={tooltip}>
      {target}
    </Tooltip>
  );
}
