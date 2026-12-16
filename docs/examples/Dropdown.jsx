import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import btc from "cryptocurrency-icons/svg/color/btc.svg";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import sol from "cryptocurrency-icons/svg/color/sol.svg";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";
import { Dropdown, IconStack } from "../../src/index.tsx";

const markets = [
  { label: "SOL/USDCx", icon: sol, fee: "0.30%" },
  { label: "ETH/USDCx", icon: eth, fee: "0.05%" },
  { label: "BTC/USDCx", icon: btc, fee: "0.05%" },
];

export default function Example() {
  const [market, setMarket] = useState(markets[1]);
  return (
    <Dropdown
      trigger={
        <>
          <IconStack>
            <img src={market.icon} alt="" />
            <img src={usdc} alt="" />
          </IconStack>
          <span className="grid gap-1 text-left text-sm leading-none">
            {market.label}
            <span className="text-xs leading-none font-normal text-sh-muted">
              {market.fee} fee
            </span>
          </span>
          <ChevronDown size={14} aria-hidden="true" />
        </>
      }
      items={markets.map((item) => ({
        label: item.label,
        onSelect: () => setMarket(item),
      }))}
    />
  );
}
