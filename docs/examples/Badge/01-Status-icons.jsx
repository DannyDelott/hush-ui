import React from "react";
import { Badge } from "../../../src/index.tsx";

export default function Example() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <Badge tone="success">
        <svg
          aria-hidden="true"
          width="14"
          height="14"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="m2 8 4 4 8-8" />
        </svg>
        Verified
      </Badge>
      <Badge tone="warning">
        <svg
          aria-hidden="true"
          width="14"
          height="14"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <circle cx="8" cy="8" r="6.5" />
          <path d="M8 4v4l3 2" />
        </svg>
        In review
      </Badge>
    </div>
  );
}
