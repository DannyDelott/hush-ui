import React from "react";
import { FormattedNumber } from "../../../src/index.tsx";

export default function Example() {
  return (
    <FormattedNumber value={1000000000000000001n} decimals={18} suffix=" ETH" />
  );
}
