import React from "react";
import { Badge, Disclosure } from "../../../src/index.tsx";

export default function Example() {
  return (
    <Disclosure
      className="max-w-sm"
      summary={
        <span className="flex flex-wrap items-center gap-2">
          Export <Badge tone="success">Ready</Badge>
        </span>
      }
    >
      The file contains 32 rows in CSV format.
    </Disclosure>
  );
}
