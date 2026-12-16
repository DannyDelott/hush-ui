import React from "react";
import { AssetLabel } from "../../../src/index.tsx";
import ltc from "cryptocurrency-icons/svg/color/ltc.svg";

export default function Example() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <AssetLabel symbol="LTC" src={ltc} size="lg" />
      <span className="text-[var(--sh-muted)]">Litecoin</span>
    </div>
  );
}
