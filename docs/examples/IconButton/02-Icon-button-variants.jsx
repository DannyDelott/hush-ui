import React from "react";
import { IconButton } from "../../../src/index.tsx";

export default function Example() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      {["primary", "secondary", "ghost"].map((variant) => (
        <IconButton
          key={variant}
          variant={variant}
          aria-label={`Search (${variant})`}
        >
          <svg
            aria-hidden="true"
            width="20"
            height="20"
            viewBox="0 0 20 20"
            stroke="currentColor"
            strokeWidth="1.6"
            fill="none"
          >
            <circle cx="8.5" cy="8.5" r="6" />
            <path d="m13 13 5 5" />
          </svg>
        </IconButton>
      ))}
    </div>
  );
}
