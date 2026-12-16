import React from "react";
import sol from "cryptocurrency-icons/svg/color/sol.svg";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";
import { IconStack } from "../../../src/index.tsx";

export default function Example() {
  return (
    <div className="flex items-center gap-2.5">
      <IconStack variant="header">
        <img src={sol} alt="" />
        <img src={usdc} alt="" />
      </IconStack>
      <div>
        <div className="text-lg font-medium leading-[1.3]">SOL/USDC</div>
        <div className="text-xs text-[var(--sh-muted)]">0.05% fee</div>
      </div>
    </div>
  );
}
