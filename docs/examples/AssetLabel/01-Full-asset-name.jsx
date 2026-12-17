import React from "react";
import { AssetLabel } from "../../../src/index.tsx";

const sol = "./tokens/sol.png";

export default function Example() {
  return (
    <div className="grid min-h-12 content-center text-sm">
      <AssetLabel symbol="SOL" src={sol} size="sm" />
      <span className="pl-8 text-xs text-sh-muted">Solana</span>
    </div>
  );
}
