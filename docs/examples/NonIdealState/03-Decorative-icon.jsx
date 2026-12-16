import React from "react";
import { NonIdealState } from "../../../src/index.tsx";
export default function Example() {
  return (
    <NonIdealState
      variant="compact"
      title="No bookmarks"
      icon={
        <svg
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        >
          <path d="M6 3h12v18l-6-4-6 4z" />
        </svg>
      }
      description="Bookmark a page to find it here."
    />
  );
}
