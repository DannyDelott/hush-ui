import React from "react";
import { Disclosure } from "../../src/index.tsx";

export default function Example() {
  return (
    <Disclosure
      summary="About position funds"
      className="max-w-sm text-sm text-sh-action"
    >
      <ul className="list-disc space-y-2 pl-5 text-sh-label">
        <li>Fees you earned on trades</li>
        <li>Tokens left over after a deposit</li>
        <li>Tokens from liquidity you removed</li>
      </ul>
    </Disclosure>
  );
}
