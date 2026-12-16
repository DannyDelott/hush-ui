import React from "react";
import { ShieldCheck } from "lucide-react";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";
import { Heading, IconStack } from "../../../src/index.tsx";

export default function Example() {
  return (
    <div className="grid w-full max-w-[368px] grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 gap-y-1 px-5 py-4">
      <IconStack variant="feature" className="min-[700px]:row-span-2">
        <img src={eth} alt="" />
        <img src={usdc} alt="" />
      </IconStack>
      <Heading level={2}>ETH / USDCx</Heading>
      <div className="col-span-full flex flex-wrap items-center gap-2 min-[700px]:col-start-2">
        <span className="sh-chip">0.05%</span>
        <span className="sh-chip">
          <ShieldCheck size={12} aria-hidden="true" />
          Confidential
        </span>
      </div>
    </div>
  );
}
