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
        variant="reverse"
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
