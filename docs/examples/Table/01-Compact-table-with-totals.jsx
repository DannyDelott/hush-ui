import React from "react";
import { Table } from "../../../src/index.tsx";

export default function Example() {
  return (
    <Table label="USDC activity" compact>
      <thead>
        <tr>
          <th scope="col">Month</th>
          <th scope="col">Received (USDC)</th>
          <th scope="col">Sent (USDC)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">April</th>
          <td>18</td>
          <td>3</td>
        </tr>
        <tr>
          <th scope="row">May</th>
          <td>12</td>
          <td>8</td>
        </tr>
        <tr>
          <th scope="row">June</th>
          <td>15</td>
          <td>6</td>
        </tr>
      </tbody>
      <tfoot className="font-semibold">
        <tr>
          <th scope="row">Total</th>
          <td>45</td>
          <td>17</td>
        </tr>
      </tfoot>
    </Table>
  );
}
