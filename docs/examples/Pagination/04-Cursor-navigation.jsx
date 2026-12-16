import React, { useState } from "react";
import { Pagination } from "../../../src/index.tsx";

const batches = {
  start: { name: "January", next: "a7" },
  a7: { name: "February", next: "k2" },
  k2: { name: "March", next: null },
};

export default function Example() {
  const [history, setHistory] = useState(["start"]);
  const batch = batches[history.at(-1)];
  return (
    <div className="grid w-full max-w-xs gap-3">
      <strong>{batch.name}</strong>
      <Pagination
        page={history.length}
        hasNext={batch.next !== null}
        onPageChange={(page) =>
          setHistory(
            page < history.length
              ? history.slice(0, page)
              : [...history, batch.next],
          )
        }
      />
    </div>
  );
}
