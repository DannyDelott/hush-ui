import React from "react";
import { ShieldCheck } from "lucide-react";
import { NonIdealState } from "../../../src/index.tsx";

export default function Example() {
  return (
    <NonIdealState
      title="Reconnect to see your positions"
      icon={<ShieldCheck strokeWidth={1.5} />}
      description="View your assets, liquidity positions, history, and pending claims."
    />
  );
}
