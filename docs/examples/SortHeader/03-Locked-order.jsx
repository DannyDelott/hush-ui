import React, { useState } from "react";
import { Checkbox, SortHeader, Table } from "../../../src/index.tsx";

export default function Example() {
  const [locked, setLocked] = useState(true);
  const [direction, setDirection] = useState("ascending");
  const ids = ["0x22a1…50ff", "0x48c3…6991", "0xe514…67ab"];
  if (direction === "descending") ids.reverse();
  return (
    <div className="grid w-full min-w-0 gap-3">
      <Checkbox
        checked={locked}
        onChange={(event) => setLocked(event.target.checked)}
      >
        Lock order
      </Checkbox>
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
