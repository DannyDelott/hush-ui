import React from "react";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import btc from "cryptocurrency-icons/svg/color/btc.svg";
import { Badge, Heading, IconStack } from "../../../src/index.tsx";

export default function Example() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <IconStack variant="feature">
        <img src={eth} alt="" />
        <img src={btc} alt="" />
      </IconStack>
      <div className="grid justify-items-start gap-1">
        <Heading level={3}>ETH / BTC</Heading>
        <Badge>0.30%</Badge>
      </div>
    </div>
  );
}
