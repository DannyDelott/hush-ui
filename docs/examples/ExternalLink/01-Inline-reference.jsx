import React from "react";
import { ExternalLink } from "../../../src/index.tsx";

export default function Example() {
  return (
    <p className="max-w-xs text-[var(--sh-muted)]">
      Learn how to store large integers in the{" "}
      <ExternalLink href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt">
        BigInt reference
      </ExternalLink>
      .
    </p>
  );
}
