import React, { useState } from "react";
import { ArrowUpDown } from "lucide-react";
import { IconButton } from "../../src/index.tsx";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";

export default function Example() {
  const [reversed, setReversed] = useState(false);
  return (
    <div className="grid justify-items-center gap-2" aria-live="polite">
      <span className="flex items-center gap-2">
        <img alt="" src={reversed ? usdc : eth} width="22" height="22" />
        {reversed ? "USDC" : "ETH"}
      </span>
      <IconButton
        aria-label="Reverse swap direction"
        className="relative size-11 min-h-11 border-4 border-sh-canvas after:absolute after:-inset-1 hover:border-sh-text/24 hover:bg-sh-fill hover:text-sh-text active:transform-[scale(.96)] min-[800px]:pointer-fine:size-10 min-[800px]:pointer-fine:min-h-10"
        variant="secondary"
        onClick={() => setReversed(!reversed)}
      >
        <ArrowUpDown size={15} aria-hidden="true" />
      </IconButton>
      <span className="flex items-center gap-2">
        <img alt="" src={reversed ? eth : usdc} width="22" height="22" />
        {reversed ? "ETH" : "USDC"}
      </span>
    </div>
  );
}
