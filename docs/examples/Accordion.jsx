import React from "react";
import { Accordion, Disclosure } from "../../src/index.tsx";

export default function Example() {
  return (
    <Accordion className="max-w-sm">
      <Disclosure variant="question" summary="What is a network fee?">
        A network fee pays for the work to process a transfer.
      </Disclosure>
      <Disclosure variant="question" summary="Who pays the fee?">
        The sender usually pays. A sponsor can cover the fee instead.
      </Disclosure>
    </Accordion>
  );
}
