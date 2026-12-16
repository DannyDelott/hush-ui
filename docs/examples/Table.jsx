import React from "react";
import { Table } from "../../src/index.tsx";

export default function Example() {
  return (
    <Table label="Asset balances">
      <thead>
        <tr>
          <th scope="col">Asset</th>
          <th scope="col" className="text-end">
            Balance
          </th>
        </tr>
      </thead>
      <tbody>
        {[
          ["ETH", "2.75"],
          ["BTC", "0.014"],
          ["USDC", "450.00"],
        ].map(([asset, balance]) => (
          <tr key={asset}>
            <th scope="row">{asset}</th>
            <td className="text-end">{balance}</td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}
