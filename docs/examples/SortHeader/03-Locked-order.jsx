import React, { useState } from "react";
import { SortHeader, Table } from "../../../src/index.tsx";

export default function Example() {
  const [locked, setLocked] = useState(true);
  const [direction, setDirection] = useState("ascending");
  const ids = ["TX-101", "TX-102", "TX-103"];
  if (direction === "descending") ids.reverse();
  return (
    <div className="grid w-full min-w-0 gap-3">
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={locked}
          onChange={(event) => setLocked(event.target.checked)}
        />
        Lock order
      </label>
      <Table label="Transactions">
        <thead>
          <tr>
            <SortHeader
              direction={direction}
              disabled={locked}
              onSort={setDirection}
            >
              Reference
            </SortHeader>
          </tr>
        </thead>
        <tbody>
          {ids.map((id) => (
            <tr key={id}>
              <td>{id}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
}
