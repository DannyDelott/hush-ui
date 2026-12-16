import React from "react";
import { Address } from "../../../src/index.tsx";

export default function Example() {
  return (
    <Address
      value={"0x1234567890abcdef1234567890abcdef12345678"}
      head={10}
      tail={8}
    />
  );
}
