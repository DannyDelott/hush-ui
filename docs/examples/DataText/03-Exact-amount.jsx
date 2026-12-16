import React from "react";
import { DataText, formatUnits } from "../../../src/index.tsx";

export default function Example() {
  return <DataText variant="amount">{formatUnits(123456789n, 8)} BTC</DataText>;
}
