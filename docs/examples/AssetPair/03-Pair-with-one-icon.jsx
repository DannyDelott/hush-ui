import React from "react";
import { AssetPair } from "../../../src/index.tsx";
import btc from "cryptocurrency-icons/svg/color/btc.svg";

export default function Example() {
  return (
    <div className="flex items-center gap-3">
      <AssetPair
        first={{ symbol: "DEMO" }}
        second={{ symbol: "BTC", src: btc }}
        size="lg"
      />
      DEMO / BTC
    </div>
  );
}
