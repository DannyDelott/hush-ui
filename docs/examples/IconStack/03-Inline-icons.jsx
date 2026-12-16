import React from "react";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import btc from "cryptocurrency-icons/svg/color/btc.svg";
import { AssetIcon, IconStack } from "../../../src/index.tsx";

export default function Example() {
  return (
    <IconStack variant="inline">
      <AssetIcon symbol="ETH" src={eth} />
      <AssetIcon symbol="BTC" src={btc} />
      <AssetIcon symbol="DAI" />
    </IconStack>
  );
}
