import { Info } from "lucide-react";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { Tooltip } from "./overlays.js";
import { DataText, Text } from "./typography.js";

function StatsRoot({
  variant = "default",
  className = "",
  ...props
}: ComponentPropsWithoutRef<"dl"> & {
  variant?: "default" | "summary" | "asset" | "compact";
}) {
  return (
    <dl {...props} data-variant={variant} className={`sh-stats ${className}`} />
  );
}

type ItemProps = Omit<ComponentPropsWithoutRef<"div">, "children"> & {
  label: string;
  value: ReactNode;
  tone?: "neutral" | "success" | "error";
  info?: ReactNode;
  icon?: ReactNode;
  description?: ReactNode;
};

function Item({
  label,
  value,
  info,
  icon,
  description,
  tone = "neutral",
  ...props
}: ItemProps) {
  return (
    <div {...props} data-tone={tone}>
      <dt>
        {icon != null && <span aria-hidden="true">{icon}</span>}
        <Text variant="caption" muted>
          {label}
        </Text>
        {info != null && (
          <Tooltip label={info}>
            <button
              type="button"
              className="sh-info"
              aria-label={label + " information"}
            >
              <Info size={11} aria-hidden="true" />
            </button>
          </Tooltip>
        )}
      </dt>
      <dd>
        <DataText variant="strong">{value}</DataText>
        {description != null && (
          <Text variant="caption" muted>
            {description}
          </Text>
        )}
      </dd>
    </div>
  );
}

export const Stats = Object.assign(StatsRoot, { Item });
