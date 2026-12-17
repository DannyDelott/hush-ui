import React from "react";
import { Skeleton, Table } from "../../../src/index.tsx";

export default function Example() {
  const columns = ["Market", "Amount"];
  return (
    <div className="w-full max-w-sm" aria-busy="true">
      <Table label="Loading activity">
        <thead>
          <tr>
            {columns.map((name) => (
              <th key={name} scope="col">
                {name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {[1, 2, 3].map((row) => (
            <tr key={row} aria-hidden="true">
              {columns.map((name) => (
                <td key={name}>
                  <Skeleton shape="line" className="w-20 max-w-full" />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
}
