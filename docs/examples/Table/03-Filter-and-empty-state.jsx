import React, { useState } from "react";
import { Input, Table } from "../../../src/index.tsx";

export default function Example() {
  const [query, setQuery] = useState("");
  const rows = ["Bitcoin", "Ethereum", "Solana"].filter((name) =>
    name.toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <div className="grid w-full min-w-0 gap-3">
      <Input
        type="search"
        aria-label="Filter assets"
        placeholder="Filter assets"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      <Table label="Filtered assets">
        <thead>
          <tr>
            <th scope="col">Asset name</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((name) => (
            <tr key={name}>
              <td>{name}</td>
            </tr>
          ))}
          {!rows.length && (
            <tr>
              <td className="text-center text-[var(--sh-muted)]">
                <span role="status">No matching assets</span>
              </td>
            </tr>
          )}
        </tbody>
      </Table>
    </div>
  );
}
