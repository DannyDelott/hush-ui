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
        <ExternalLink
          key={href}
          href={href}
          className="min-h-[calc(2.75*var(--sh-unit))] justify-between rounded-[20px] px-[calc(.75*var(--sh-unit))] text-[calc(.75*var(--sh-unit))] leading-[1.2] font-normal text-sh-action transition-none hover:bg-sh-edge hover:no-underline [&>svg]:size-3.5"
        >
          {name}
        </ExternalLink>
      ))}
    </nav>
  );
}
