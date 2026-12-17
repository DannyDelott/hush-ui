import React from "react";
import { ExternalLink, shortenAddress } from "../../../src/index.tsx";

export default function Example() {
  const address = "0x0000000000000000000000000000000000000000";
  return (
    <ExternalLink
      variant="address"
      title={address}
      href={"https://etherscan.io/address/" + address}
    >
      {shortenAddress(address)}
    </ExternalLink>
  );
}
