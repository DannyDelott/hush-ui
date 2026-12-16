import React from "react";
import { ExternalLink, shortenAddress } from "../../../src/index.tsx";

export default function Example() {
  const address = "0x0000000000000000000000000000000000000000";
  return (
    <ExternalLink
      className="gap-1.5 font-mono [&>svg]:size-3.5"
      title={address}
      href={"https://etherscan.io/address/" + address}
    >
      {shortenAddress(address)}
    </ExternalLink>
  );
}
