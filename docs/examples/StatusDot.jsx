import React from "react";
import { Wallet } from "lucide-react";
import { StatusDot } from "../../src/index.tsx";

export default function Example() {
  return (
    <div className="flex w-full max-w-xs items-center gap-2 border-b border-sh-edge p-4">
      <Wallet size={22} aria-hidden="true" />
      <span className="flex-1 text-sm font-medium">Wallet</span>
      <StatusDot tone="success" label="Connected" />
    </div>
  );
}
