import React from "react";
import { IconButton } from "../../../src/index.tsx";

export default function Example() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      {["sm", "md", "lg", "xl"].map((size) => (
        <IconButton key={size} size={size} aria-label={`Add (${size})`}>
          <svg
            aria-hidden="true"
            width="1.5em"
            height="1.5em"
            viewBox="0 0 20 20"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          >
            <path d="M10 3v14M3 10h14" />
          </svg>
        </IconButton>
      ))}
    </div>
  );
}
