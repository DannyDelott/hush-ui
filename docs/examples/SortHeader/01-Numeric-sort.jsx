import React, { useState } from "react";
import { SortHeader, Table } from "../../../src/index.tsx";

export default function Example() {
  const [direction, setDirection] = useState("descending");
  const rows = [
    ["ETH / USDCx", 91210],
    ["SOL / USDCx", 27102],
    ["BTC / USDCx", 8200],
  ];
  rows.sort((a, b) => (direction === "ascending" ? a[1] - b[1] : b[1] - a[1]));
  return (
    <Table label="Daily market volume">
      <thead>
        <tr>
          <th scope="col">Market</th>
          <SortHeader
            className="justify-end"
            direction={direction}
            onSort={setDirection}
          >
            24H Volume
          </SortHeader>
        </tr>
      </thead>
      <tbody>
        {rows.map(([name, volume]) => (
          <tr key={name}>
            <th scope="row" className="h-14 text-sm whitespace-nowrap">
              {name}
            </th>
            <td className="text-end text-sm tabular-nums">
              ${volume.toLocaleString("en-US")}
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}
