import React, { useState } from "react";
import { SortHeader, Table } from "../../src/index.tsx";

export default function Example() {
  const [direction, setDirection] = useState("ascending");
  const names = ["Savings", "Daily", "Reserve"].sort();
  if (direction === "descending") names.reverse();
  return (
    <Table label="Accounts">
      <thead>
        <tr>
          <SortHeader direction={direction} onSort={setDirection}>
            Account
          </SortHeader>
        </tr>
      </thead>
      <tbody>
        {names.map((name) => (
          <tr key={name}>
            <td>{name}</td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}
