import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Card, Table, Tabs } from "../../../src/index.tsx";

const trades = [
  {
    from: "SOL",
    to: "USDCx",
    price: "53.68",
    sol: "2",
    usdc: "107.36",
    time: "1m ago",
    mine: false,
  },
  {
    from: "USDCx",
    to: "SOL",
    price: "53.70",
    sol: "0.5",
    usdc: "26.85",
    time: "4m ago",
    mine: true,
  },
];

function TradeRows({ rows, personal = false }) {
  const columns = personal
    ? ["In", "Out", "Price", "Remaining", "Time"]
    : ["Price", "SOL", "USDCx", "Time"];
  return (
    <Table
      label="SOL / USDCx trades"
      className="whitespace-nowrap tabular-nums"
    >
      <thead>
        <tr>
          <th scope="col">Direction</th>
          {columns.map((label) => (
            <th key={label} scope="col" className="text-end">
              {label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map(({ from, to, price, sol, usdc, time }) => (
          <tr key={time}>
            <th scope="row">
              <span className="inline-flex min-h-11 items-center gap-1.5 font-medium">
                {from}
                <ArrowRight
                  size={11}
                  aria-hidden="true"
                  className="text-sh-muted"
                />
                <span className="sr-only">to</span>
                {to}
              </span>
            </th>
            {personal && (
              <>
                <td className="text-end">
                  {from === "SOL" ? sol : usdc} {from}
                </td>
                <td className="text-end">
                  {to === "SOL" ? sol : usdc} {to}
                </td>
              </>
            )}
            <td className="text-end">
              {price} <span className="text-xs text-sh-muted">USDCx</span>
            </td>
            {personal ? (
              <td className="text-end text-sh-muted">—</td>
            ) : (
              <>
                <td className="text-end">{sol}</td>
                <td className="text-end">{usdc}</td>
              </>
            )}
            <td className="text-end">{time}</td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}

export default function Example() {
  const [tab, setTab] = useState("all");
  return (
    <Card className="w-full min-w-0 overflow-hidden p-0 [&_[role=tabpanel]]:pt-0 [&_.sh-table-scroll]:rounded-none [&_.sh-table-scroll]:border-0">
      <Tabs
        label="Market activity"
        variant="underline"
        value={tab}
        onChange={setTab}
        items={[
          {
            value: "all",
            label: "Trade History",
            content: <TradeRows rows={trades} />,
          },
          {
            value: "mine",
            label: "Your Trades",
            content: (
              <TradeRows personal rows={trades.filter((row) => row.mine)} />
            ),
          },
        ]}
      />
    </Card>
  );
}
