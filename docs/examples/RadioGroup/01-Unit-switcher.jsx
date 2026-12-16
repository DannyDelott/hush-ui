import React, { useState } from "react";
import { RadioGroup, DataText } from "../../../src/index.tsx";

export default function Example() {
  const [unit, setUnit] = useState("ETH");
  const prices = { ETH: "2,500 USDC", USDC: "0.0004 ETH" };
  return (
    <div className="grid justify-items-center gap-4">
      <output>
        <DataText variant="strong">
          1 {unit} = {prices[unit]}
        </DataText>
      </output>
      <RadioGroup
        label="Display unit"
        value={unit}
        onChange={setUnit}
        options={[
          { value: "ETH", label: "ETH" },
          { value: "USDC", label: "USDC" },
        ]}
      />
    </div>
  );
}
