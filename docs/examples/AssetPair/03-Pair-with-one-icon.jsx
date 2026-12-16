import React from "react";
import { AssetPair } from "../../../src/index.tsx";
import btc from "cryptocurrency-icons/svg/color/btc.svg";

export default function Example() {
  return (
    <div className="flex items-center gap-3 text-sm font-medium">
      <AssetPair
        first={{ symbol: "XYZ" }}
        second={{ symbol: "BTC", src: btc }}
      />
      XYZ / BTC
    </div>
  );
}
