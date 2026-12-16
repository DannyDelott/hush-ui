import React from "react";
import { Toast } from "../../../src/index.tsx";
export default function Example() {
  return (
    <div className="grid gap-2">
      <Toast tone="success">Received 25 USDCx</Toast>
      <Toast tone="warning">Approve transaction in your wallet</Toast>
      <Toast tone="error">Transaction rejected</Toast>
    </div>
  );
}
