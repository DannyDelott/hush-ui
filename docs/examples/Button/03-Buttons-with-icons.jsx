import React, { useState } from "react";
import { Button } from "../../../src/index.tsx";

export default function Example() {
  const [page, setPage] = useState(2);
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Button
        variant="secondary"
        disabled={page === 1}
        onClick={() => setPage(page - 1)}
      >
        <svg
          aria-hidden="true"
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M7 3 2 8l5 5M2 8h12" />
        </svg>
        Back
      </Button>
      <output className="text-sm tabular-nums">{page} / 3</output>
      <Button disabled={page === 3} onClick={() => setPage(page + 1)}>
        Next
        <svg
          aria-hidden="true"
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="m9 3 5 5-5 5M2 8h12" />
        </svg>
      </Button>
    </div>
  );
}
