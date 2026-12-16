import React from "react";
import { Accordion, Disclosure } from "../../../src/index.tsx";

export default function Example() {
  return (
    <Accordion multiple className="max-w-sm">
      <Disclosure variant="question" open summary="When can I claim funds?">
        You can claim funds after the network confirms the transfer.
      </Disclosure>
      <Disclosure variant="question" summary="Where do the funds go?">
        The receipt shows the destination address.
      </Disclosure>
    </Accordion>
  );
}
