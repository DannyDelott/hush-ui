import React, { useRef, useState } from "react";
import { IconButton, Input } from "../../../src/index.tsx";

export default function Example() {
  const [query, setQuery] = useState("Ethereum");
  const field = useRef(null);
  return (
    <div className="flex w-full max-w-xs items-center gap-2">
      <Input
        ref={field}
        className="min-w-0 flex-1"
        aria-label="Search assets"
        placeholder="Search assets"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      <IconButton
        aria-label="Clear search"
        variant="secondary"
        disabled={!query}
        onClick={() => {
          setQuery("");
          field.current.focus();
        }}
      >
        <svg
          aria-hidden="true"
          width="18"
          height="18"
          viewBox="0 0 18 18"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        >
          <path d="m4 4 10 10M4 14 14 4" />
        </svg>
      </IconButton>
    </div>
  );
}
