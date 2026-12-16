import React, { useState } from "react";
import { AssetPair, Button } from "../../../src/index.tsx";
import btc from "cryptocurrency-icons/svg/color/btc.svg";
import eth from "cryptocurrency-icons/svg/color/eth.svg";

export default function Example() {
  const [reverse, setReverse] = useState(false);
  const assets = [
    { symbol: "BTC", src: btc },
    { symbol: "ETH", src: eth },
  ];
  const [first, second] = reverse ? assets.reverse() : assets;
  return (
    <div className="grid justify-items-center gap-3">
      <AssetPair first={first} second={second} />
      <output>
        {first.symbol} / {second.symbol}
      </output>
      <Button variant="secondary" onClick={() => setReverse(!reverse)}>
        Reverse order
      </Button>
    </div>
  );
}
