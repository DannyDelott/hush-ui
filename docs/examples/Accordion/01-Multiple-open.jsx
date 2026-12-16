import React from "react";
import { Accordion, Disclosure } from "../../../src/index.tsx";

export default function Example() {
  return (
    <Accordion multiple className="max-w-sm">
      <Disclosure variant="question" open summary="Why is a claim pending?">
        Your swap has finished. You can now claim the tokens in your wallet.
      </Disclosure>
      <Disclosure variant="question" summary="Which tokens can I claim?">
        You receive the tokens you bought and any unused part of the amount you
        paid.
      </Disclosure>
      <Disclosure variant="question" summary="How do I claim my tokens?">
        Select Claim, then approve the transfer in your wallet.
      </Disclosure>
      <Disclosure variant="question" summary="What does the network show?">
        A private transfer can hide your address while the token amounts stay
        public.
      </Disclosure>
    </Accordion>
  );
}
