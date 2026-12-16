import React from "react";
import { Disclosure } from "../../../src/index.tsx";

export default function Example() {
  return (
    <Disclosure
      variant="receipt"
      summary="Original transfer"
      meta="10:25 UTC"
      className="max-w-sm"
    >
      <p className="text-sm">125.00 USDC sent to Savings</p>
    </Disclosure>
  );
}
