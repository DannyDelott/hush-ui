import React from "react";
import { AssetLabel } from "../../../src/index.tsx";
import sol from "cryptocurrency-icons/svg/color/sol.svg";

export default function Example() {
  return (
    <div className="grid min-h-12 content-center text-sm">
      <AssetLabel symbol="SOL" src={sol} size="sm" />
      <span className="pl-8 text-xs text-sh-muted">Solana</span>
    </div>
  );
}
