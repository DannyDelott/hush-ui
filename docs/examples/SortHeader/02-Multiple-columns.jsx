import React, { useState } from "react";
import { SortHeader, Table } from "../../../src/index.tsx";

export default function Example() {
  const [sort, setSort] = useState({ key: "Name", direction: "ascending" });
  const rows = [
    { Name: "Bitcoin", Symbol: "BTC" },
    { Name: "Cardano", Symbol: "ADA" },
    { Name: "Ethereum", Symbol: "ETH" },
  ];
  rows.sort((a, b) => a[sort.key].localeCompare(b[sort.key]));
  if (sort.direction === "descending") rows.reverse();
  return (
    <Table label="Asset directory">
      <thead>
        <tr>
          {["Name", "Symbol"].map((key) => (
            <SortHeader
              key={key}
              direction={sort.key === key ? sort.direction : undefined}
              onSort={(direction) => setSort({ key, direction })}
            >
              {key}
            </SortHeader>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.Symbol}>
            <th scope="row">{row.Name}</th>
            <td>{row.Symbol}</td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}
