import React, { useState } from "react";
import { RadioGroup } from "../../src/index.tsx";

export default function Example() {
  const [side, setSide] = useState("Buy");
  return (
    <div className="grid w-full max-w-96 [&_label]:flex-1 [--sh-strong:var(--sh-text)] [--sh-tint:color-mix(in_srgb,var(--sh-text)_10%,transparent)]">
      <RadioGroup
        label="Trade side"
        value={side}
        onChange={setSide}
        options={["Buy", "Sell"].map((value) => ({
          value,
          label: value,
        }))}
      />
    </div>
  );
}
