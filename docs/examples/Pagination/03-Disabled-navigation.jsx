import React, { useState } from "react";
import { Pagination } from "../../../src/index.tsx";

export default function Example() {
  const [page, setPage] = useState(3);
  const [locked, setLocked] = useState(true);
  return (
    <div className="grid w-full max-w-sm gap-3">
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={locked}
          onChange={(event) => setLocked(event.target.checked)}
        />
        Lock current page
      </label>
      <Pagination
        page={page}
        pageCount={5}
        disabled={locked}
        onPageChange={setPage}
      />
    </div>
  );
}
