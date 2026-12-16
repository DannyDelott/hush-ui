import React from "react";
import { ExternalLink } from "../../../src/index.tsx";

export default function Example() {
  const link =
    "items-baseline gap-1 text-sm underline underline-offset-2 [&>svg]:size-3";
  return (
    <p className="max-w-sm text-sm text-sh-label">
      Before you use the explorer, review its{" "}
      <ExternalLink href="https://etherscan.io/terms" className={link}>
        Terms of Service
      </ExternalLink>{" "}
      and{" "}
      <ExternalLink href="https://etherscan.io/privacyPolicy" className={link}>
        Privacy Policy
      </ExternalLink>
      .
    </p>
  );
}
