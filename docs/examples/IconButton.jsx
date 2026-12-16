import React, { useState } from "react";
import { IconButton } from "../../src/index.tsx";

export default function Example() {
  const [pinned, setPinned] = useState(false);
  return (
    <IconButton
      aria-label="Favorite"
      aria-pressed={pinned}
      variant={pinned ? "primary" : "secondary"}
      onClick={() => setPinned(!pinned)}
    >
      <svg
        aria-hidden="true"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
        fill={pinned ? "currentColor" : "none"}
      >
        <path d="M12 2 15 9 22 9 16.5 14 18 21 12 17 6 21 7.5 14 2 9 9 9Z" />
      </svg>
    </IconButton>
  );
}
