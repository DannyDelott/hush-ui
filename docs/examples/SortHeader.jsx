import React, { useState } from "react";
import { ShieldCheck } from "lucide-react";
import { SortHeader, Table } from "../../src/index.tsx";

export default function Example() {
  const [direction, setDirection] = useState("ascending");
  const rows = [
    ["Mint", "824…18"],
    ["Collect", "391…42"],
    ["Increase", "105…64"],
  ];
  rows.sort(([a], [b]) => a.localeCompare(b));
  if (direction === "descending") rows.reverse();
  return (
    <Table label="Liquidity activity">
      <thead>
        <tr>
          <SortHeader direction={direction} onSort={setDirection}>
            Action
          </SortHeader>
          <th scope="col" className="text-end">
            Position
          </th>
        </tr>
      </thead>
      <tbody>
        {rows.map(([action, position]) => (
          <tr key={position}>
            <td>
              <span className="inline-flex min-h-11 items-center gap-1.5 text-sm">
                {action}
                <ShieldCheck
                  size={11}
                  aria-hidden="true"
                  className="text-sh-success"
                />
              </span>
            </td>
            <td className="text-end text-sm text-sh-muted tabular-nums">
              {position}
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}
