import React, { useState } from "react";
import btc from "cryptocurrency-icons/svg/color/btc.svg";
import ada from "cryptocurrency-icons/svg/color/ada.svg";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import { AssetIcon, SortHeader, Table } from "../../../src/index.tsx";

export default function Example() {
  const [sort, setSort] = useState({ key: "Name", direction: "ascending" });
  const rows = [
    { Name: "Bitcoin", Symbol: "BTC", src: btc },
    { Name: "Cardano", Symbol: "ADA", src: ada },
    { Name: "Ethereum", Symbol: "ETH", src: eth },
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
            <th scope="row">
              <span className="inline-flex min-h-11 items-center gap-3">
                <AssetIcon src={row.src} symbol={row.Symbol} size="sm" />
                {row.Name}
              </span>
            </th>
            <td>{row.Symbol}</td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}
