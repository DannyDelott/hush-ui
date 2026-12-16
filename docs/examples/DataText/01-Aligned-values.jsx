import React from "react";
import { DataText } from "../../../src/index.tsx";

export default function Example() {
  return (
    <dl className="grid w-full max-w-64 grid-cols-[1fr_auto] gap-3 text-sm">
      <dt>Subtotal</dt>
      <dd className="text-right">
        <DataText>$184.00</DataText>
      </dd>
      <dt>Fee</dt>
      <dd className="text-right">
        <DataText>$0.25</DataText>
      </dd>
      <dt>Total</dt>
      <dd className="text-right">
        <DataText variant="strong">$184.25</DataText>
      </dd>
    </dl>
  );
}
