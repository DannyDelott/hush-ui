import React from "react";
import { AssetIcon } from "../../../src/index.tsx";
import btc from "cryptocurrency-icons/svg/color/btc.svg";

export default function Example() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      {["xs", "sm", "md", "lg", "xl"].map((size) => (
        <div key={size} className="grid justify-items-center gap-2">
          <AssetIcon symbol="BTC" src={btc} size={size} />
          <span>{size}</span>
        </div>
      ))}
    </div>
  );
}
