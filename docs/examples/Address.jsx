import React from "react";
import { Address } from "../../src/index.tsx";

export default function Example() {
  return (
    <Address
      variant="field"
      className="w-full max-w-96"
      value={"0x1234567890abcdef1234567890abcdef12345678"}
    />
  );
}
