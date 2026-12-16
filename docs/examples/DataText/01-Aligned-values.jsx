import React from "react";
import { DataText } from "../../../src/index.tsx";

export default function Example() {
  return (
    <table className="w-full max-w-64 text-left">
      <thead className="text-xs text-sh-muted">
        <tr>
          <th scope="col" className="font-normal">
            Asset
          </th>
          <th scope="col" className="text-right font-normal">
            Value
          </th>
        </tr>
      </thead>
      <tbody>
        {[
          ["USDCx", "$184.25"],
          ["ALEO", "$72.50"],
          ["ETH", "$8.10"],
        ].map(([asset, value]) => (
          <tr key={asset}>
            <th scope="row" className="pt-3">
              <DataText variant="strong">{asset}</DataText>
            </th>
            <td className="pt-3 text-right">
              <DataText>{value}</DataText>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
