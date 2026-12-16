import React from "react";
import { Table } from "../../../src/index.tsx";

export default function Example() {
  return (
    <Table label="Transfer history" className="min-w-[760px] whitespace-nowrap">
      <thead>
        <tr>
          {["Reference", "Date", "From", "To", "Amount", "Status"].map(
            (label) => (
              <th key={label} scope="col">
                {label}
              </th>
            ),
          )}
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">0x81ab…e164</th>
          <td>June 12</td>
          <td>Ethereum</td>
          <td>Solana</td>
          <td>25 USDC</td>
          <td>Complete</td>
        </tr>
        <tr>
          <th scope="row">0x72fa…ad11</th>
          <td>June 13</td>
          <td>Solana</td>
          <td>Ethereum</td>
          <td>10 USDC</td>
          <td>Pending</td>
        </tr>
      </tbody>
    </Table>
  );
}
