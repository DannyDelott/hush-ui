import React from "react";
import { ExternalLink } from "../../src/index.tsx";

export default function Example() {
  return (
    <nav
      aria-label="Resources"
      className="grid w-[220px] max-w-full rounded-3xl bg-sh-track p-[calc(.5*var(--sh-unit))]"
    >
      {[
        ["Ethereum Docs", "https://ethereum.org/en/developers/docs/"],
        ["Block Explorer", "https://etherscan.io/"],
      ].map(([name, href]) => (
        <ExternalLink key={href} href={href} variant="menu">
          {name}
        </ExternalLink>
      ))}
    </nav>
  );
}
