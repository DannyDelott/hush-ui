import React from "react";
import { Accordion, Disclosure } from "../../src/index.tsx";

export default function Example() {
  return (
    <Accordion className="max-w-sm">
      <Disclosure variant="question" summary="What is a liquidity position?">
        A position tracks the assets you supply to a pool and the fees you earn.
      </Disclosure>
      <Disclosure variant="question" summary="When do I earn fees?">
        You earn a share of the fees on swaps while the price stays in your
        range.
      </Disclosure>
    </Accordion>
  );
}
