import React from "react";
import { AssetIcon, Stats } from "../../../src/index.tsx";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";

const sol = "./tokens/sol.png";

export default function Example() {
  return (
    <Stats variant="asset" aria-label="Asset breakdown">
      <Stats.Item
        icon={<AssetIcon symbol="SOL" src={sol} />}
        label="SOL"
        value="4,772.469430815"
        description={
          <>
            <span>$256,129.95 </span>
            <span>·</span>
            <span> 65.45%</span>
          </>
        }
      />
      <Stats.Item
        icon={<AssetIcon symbol="USDCx" src={usdc} />}
        label="USDCx"
        value="135,191.936739"
        description={
          <>
            <span>$135,178.21 </span>
            <span>·</span>
            <span> 34.55%</span>
          </>
        }
      />
    </Stats>
  );
}
