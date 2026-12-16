import React from "react";
import { ExternalLink } from "../../src/index.tsx";

export default function Example() {
  return (
    <nav
      aria-label="Resources"
      className="grid w-[220px] max-w-full rounded-2xl bg-sh-panel p-2"
    >
      {[
        ["Ethereum Docs", "https://ethereum.org/en/developers/docs/"],
        ["Block Explorer", "https://etherscan.io/"],
      ].map(([name, href]) => (
        <ExternalLink
          key={href}
          href={href}
          className="min-h-11 justify-between rounded-xl px-3 text-sm font-medium text-sh-action hover:bg-sh-hover hover:no-underline [&>svg]:size-3.5"
        >
          {name}
        </ExternalLink>
      ))}
    </nav>
  );
}
