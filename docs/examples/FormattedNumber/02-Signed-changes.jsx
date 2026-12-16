import React from "react";
import { TrendingDown, TrendingUp } from "lucide-react";
import { FormattedNumber } from "../../../src/index.tsx";

export default function Example() {
  const changes = [
    { period: "1H", value: 125n },
    { period: "1D", value: -72n },
    { period: "1W", value: 0n },
  ];
  return (
    <ul className="grid gap-2 text-sm">
      {changes.map(({ period, value }) => {
        const Trend = value < 0n ? TrendingDown : TrendingUp;
        return (
          <li key={period} className="flex min-h-5 items-center gap-1.5">
            <span
              className={`flex items-center gap-1.5 ${value > 0n ? "text-sh-success" : value < 0n ? "text-sh-error" : "text-sh-label"}`}
            >
              {value !== 0n && <Trend size={14} aria-hidden="true" />}
              <FormattedNumber
                value={value}
                decimals={2}
                prefix={value > 0n ? "+" : ""}
                suffix="%"
              />
            </span>
            <span className="text-sh-muted">past {period}</span>
          </li>
        );
      })}
    </ul>
  );
}
