import React, { useState } from "react";
import { Button, Table } from "../../../src/index.tsx";

const trades = [
  { id: 21, amount: "0.12 ETH", price: "$2,500.00" },
  { id: 22, amount: "0.08 ETH", price: "$2,501.12" },
  { id: 23, amount: "0.41 ETH", price: "$2,500.86" },
];

export default function Example() {
  const [count, setCount] = useState(1);
  return (
    <div className="grid w-full gap-3">
      <Table label="Recent trades">
        <thead>
          <tr>
            <th scope="col">Trade</th>
            <th scope="col">Amount</th>
            <th scope="col">Price</th>
          </tr>
        </thead>
        <tbody>
          {trades
            .slice(0, count)
            .reverse()
            .map((trade) => (
              <tr key={trade.id} data-new-row={trade.id !== trades[0].id}>
                <th scope="row">#{trade.id}</th>
                <td>{trade.amount}</td>
                <td>{trade.price}</td>
              </tr>
            ))}
        </tbody>
      </Table>
      <Button
        className="justify-self-start"
        size="sm"
        onClick={() => setCount(count === trades.length ? 1 : count + 1)}
      >
        {count === trades.length ? "Reset trades" : "Add trade"}
      </Button>
    </div>
  );
}
