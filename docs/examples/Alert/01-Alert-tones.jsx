import React from "react";
import { Alert } from "../../../src/index.tsx";
export default function Example() {
  return (
    <div className="grid w-full max-w-sm gap-2">
      <Alert tone="success">Transfer confirmed.</Alert>
      <Alert tone="warning">The quote expires in 15 seconds.</Alert>
      <Alert tone="error">Not enough ETH for the network fee.</Alert>
    </div>
  );
}
