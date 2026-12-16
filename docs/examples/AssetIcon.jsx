import React from "react";
import { AssetIcon } from "../../src/index.tsx";
import eth from "cryptocurrency-icons/svg/color/eth.svg";

export default function Example() {
  return <AssetIcon symbol="ETH" src={eth} size="lg" />;
}
