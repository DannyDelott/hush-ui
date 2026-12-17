import React from "react";
import { ExternalLink } from "../../../src/index.tsx";

export default function Example() {
  return (
    <p className="max-w-sm text-sm text-sh-label">
      Before you use the explorer, review its{" "}
      <ExternalLink href="https://etherscan.io/terms" variant="reference">
        Terms of Service
      </ExternalLink>{" "}
      and{" "}
      <ExternalLink
        href="https://etherscan.io/privacyPolicy"
        variant="reference"
      >
        Privacy Policy
      </ExternalLink>
      .
    </p>
  );
}
