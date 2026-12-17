import React, { useState } from "react";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";
import { AssetIcon, SortHeader, Table } from "../../src/index.tsx";

const assets = [
  {
    symbol: "ETH",
    name: "Ethereum",
    icon: eth,
    public: 1,
    private: 1.75,
    total: 2.75,
    value: 5500,
  },
  {
    symbol: "USDC",
    name: "USD Coin",
    icon: usdc,
    public: 125,
    private: 325,
    total: 450,
    value: 450,
  },
];
const columns = {
  symbol: "Asset",
  public: "Public",
  private: "Private",
  total: "Total",
  value: "Value",
};

export default function Example() {
  const [sort, setSort] = useState({ key: "value", direction: "descending" });
  const rows = [...assets].sort((a, b) => {
    const order =
      sort.key === "symbol"
        ? a.symbol.localeCompare(b.symbol)
        : a[sort.key] - b[sort.key];
    return sort.direction === "ascending" ? order : -order;
  });
  return (
    <Table
      label="Asset balances"
      variant="numeric"
      className="whitespace-nowrap"
    >
      <thead>
        <tr>
          {Object.entries(columns).map(([key, title]) => (
            <SortHeader
              key={key}
              direction={sort.key === key ? sort.direction : undefined}
              onSort={(direction) => setSort({ key, direction })}
            >
              {title}
            </SortHeader>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((asset) => (
          <tr key={asset.symbol}>
            <th scope="row">
              <div className="flex min-h-12 items-center gap-3">
                <span aria-hidden="true">
                  <AssetIcon size="sm" src={asset.icon} symbol={asset.symbol} />
                </span>
                <span className="grid gap-1">
                  <span className="font-medium">{asset.symbol}</span>
                  <span className="text-xs text-sh-muted">{asset.name}</span>
                </span>
              </div>
            </th>
            <td>{asset.public}</td>
            <td>{asset.private}</td>
            <td>{asset.total}</td>
            <td>
              {asset.value.toLocaleString("en-US", {
                style: "currency",
                currency: "USD",
              })}
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}
