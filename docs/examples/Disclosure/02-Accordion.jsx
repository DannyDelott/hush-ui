import React, { useId } from "react";
import { Disclosure } from "../../../src/index.tsx";

export default function Example() {
  const group = useId();
  return (
    <div className="w-full max-w-sm divide-y divide-[var(--sh-edge)]">
      <Disclosure name={group} summary="What is a symbol?">
        A short label for an asset, such as ETH.
      </Disclosure>
      <Disclosure name={group} summary="What is an address?">
        An identifier for a destination on a network.
      </Disclosure>
    </div>
  );
}
