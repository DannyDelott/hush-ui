import React from "react";
import { AssetIcon, Stats } from "../../../src/index.tsx";
import sol from "cryptocurrency-icons/svg/color/sol.svg";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";

export default function Example() {
  return (
    <Stats variant="asset" aria-label="Asset breakdown">
      <Stats.Item
        icon={<AssetIcon symbol="SOL" src={sol} />}
        label="SOL"
        value="4,772.469430815"
        description="$256,129.95 · 65.45%"
      />
      <Stats.Item
        icon={<AssetIcon symbol="USDC" src={usdc} />}
        label="USDC"
        value="135,191.936739"
        description="$135,178.21 · 34.55%"
      />
    </Stats>
  );
}
