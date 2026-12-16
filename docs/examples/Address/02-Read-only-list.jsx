import React from "react";
import { Address } from "../../../src/index.tsx";

export default function Example() {
  const accounts = [
    "0x1234567890abcdef1234567890abcdef12345678",
    "0xabcdef1234567890abcdef1234567890abcdef12",
  ];
  return (
    <ul className="grid gap-3 text-sm">
      {accounts.map((account) => (
        <li key={account}>
          <Address value={account} head={10} tail={6} copyable={false} />
        </li>
      ))}
    </ul>
  );
}
