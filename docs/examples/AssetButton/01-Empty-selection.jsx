import React, { useState } from "react";
import { TokenPicker } from "../../TokenPicker.jsx";
export default function Example() {
  const [symbol, setSymbol] = useState("");
  return <TokenPicker symbol={symbol} onSelect={setSymbol} />;
}
