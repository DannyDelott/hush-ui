import React, { useState } from "react";
import { Pagination, Select } from "../../../src/index.tsx";

export default function Example() {
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(25);
  const total = 42;
  return (
    <div className="grid w-full max-w-sm gap-3">
      <label className="flex items-center gap-2">
        Rows per page
        <Select
          value={size}
          onChange={(event) => {
            setSize(Number(event.target.value));
            setPage(1);
          }}
        >
          {[10, 25, 50].map((n) => (
            <option key={n}>{n}</option>
          ))}
        </Select>
      </label>
      <output className="tabular-nums">
        {(page - 1) * size + 1}–{Math.min(page * size, total)} of {total} rows
      </output>
      <Pagination
        page={page}
        pageCount={Math.ceil(total / size)}
        onPageChange={setPage}
      />
    </div>
  );
}
