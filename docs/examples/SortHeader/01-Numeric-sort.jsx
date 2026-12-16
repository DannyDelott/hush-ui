import React, { useState } from "react";
import { SortHeader, Table } from "../../../src/index.tsx";

export default function Example() {
  const [direction, setDirection] = useState("descending");
  const rows = [
    ["Daily", 2],
    ["Reserve", 14],
    ["Savings", 7],
  ];
  rows.sort((a, b) => (direction === "ascending" ? a[1] - b[1] : b[1] - a[1]));
  return (
    <Table label="Activity by account">
      <thead>
        <tr>
          <th scope="col">Account</th>
          <SortHeader
            className="justify-end"
            direction={direction}
            onSort={setDirection}
          >
            Transfers
          </SortHeader>
        </tr>
      </thead>
      <tbody>
        {rows.map(([name, count]) => (
          <tr key={name}>
            <th scope="row">{name}</th>
            <td className="text-end">{count}</td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}
