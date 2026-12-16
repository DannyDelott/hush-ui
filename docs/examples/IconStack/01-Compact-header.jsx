import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import sol from "cryptocurrency-icons/svg/color/sol.svg";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import { DataText, Dropdown, IconStack, Text } from "../../../src/index.tsx";

const pairs = [
  { symbol: "SOL", icon: sol, fee: "0.30%" },
  { symbol: "ETH", icon: eth, fee: "0.05%" },
];

export default function Example() {
  const [pair, setPair] = useState(pairs[0]);
  return (
    <Dropdown
      trigger={
        <>
          <IconStack variant="header">
            <img src={pair.icon} alt="" />
            <img src={usdc} alt="" />
          </IconStack>
          <span className="grid gap-1 text-left">
            <DataText variant="strong">{pair.symbol}/USDCx</DataText>
            <Text variant="caption" muted>
              {pair.fee} fee
            </Text>
          </span>
          <ChevronDown size={14} aria-hidden="true" />
        </>
      }
      items={pairs.map((item) => ({
        label: item.symbol + "/USDCx",
        onSelect: () => setPair(item),
      }))}
    />
  );
}
