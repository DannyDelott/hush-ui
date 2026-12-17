import React from "react";
import { AssetLabel } from "../../src/index.tsx";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";

export default function Example() {
  return <AssetLabel symbol="USDC" src={usdc} size="sm" variant="pill" />;
}
