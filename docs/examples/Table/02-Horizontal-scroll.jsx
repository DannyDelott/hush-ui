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
          <th scope="row">TR-1042</th>
          <td>June 12</td>
          <td>Daily</td>
          <td>Savings</td>
          <td>25 USDC</td>
          <td>Complete</td>
        </tr>
        <tr>
          <th scope="row">TR-1043</th>
          <td>June 13</td>
          <td>Savings</td>
          <td>Daily</td>
          <td>10 USDC</td>
          <td>Pending</td>
        </tr>
      </tbody>
    </Table>
  );
}
