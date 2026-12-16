import React from "react";
import { Disclosure } from "../../src/index.tsx";

export default function Example() {
  return (
    <Disclosure summary="What is a base unit?" className="max-w-sm">
      A base unit is the smallest amount of an asset. One bitcoin contains 100
      million satoshis.
    </Disclosure>
  );
}
