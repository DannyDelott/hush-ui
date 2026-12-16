import React, { useState } from "react";
import { AmountInput } from "../../../src/index.tsx";
import { TokenPicker } from "../../TokenPicker.jsx";

export default function Example() {
  const [symbol, setSymbol] = useState("");
  return (
    <div className="w-full max-w-96">
      <AmountInput
        label="Amount"
        precision={8}
        asset={<TokenPicker symbol={symbol} onSelect={setSymbol} />}
      />
    </div>
  );
}
