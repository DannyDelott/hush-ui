import React, { useState } from "react";
import { SortHeader, Table } from "../../../src/index.tsx";

const columns = ["Account", "Currency", "Received", "Sent"];

export default function Example() {
  const [direction, setDirection] = useState("ascending");
  const rows = [
    ["Daily", "USDC", "1,250.00", "62.00"],
    ["Savings", "ETH", "0.70", "0.25"],
  ];
  if (direction === "descending") rows.reverse();
  return (
    <Table label="Monthly totals" mobileLayout="grid">
      <thead>
        <tr>
          <SortHeader direction={direction} onSort={setDirection}>
            {columns[0]}
          </SortHeader>
          {columns.slice(1).map((label) => (
            <th key={label} scope="col">
              {label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map(([name, ...values]) => (
          <tr key={name}>
            <th scope="row" data-label={columns[0]}>
              {name}
            </th>
            {values.map((value, index) => (
              <td key={columns[index + 1]} data-label={columns[index + 1]}>
                {value}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </Table>
  );
}
