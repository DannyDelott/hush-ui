import React, { useState } from "react";
import { Wallet } from "lucide-react";
import { Address, Dropdown } from "../../../src/index.tsx";

export default function Example() {
  const [section, setSection] = useState("Portfolio");
  return (
    <div className="grid justify-items-center gap-3">
      <div className="flex items-center gap-3">
        <Address
          value="0x1234567890abcdef1234567890abcdef12345678"
          copyable={false}
        />
        <Dropdown
          trigger={
            <>
              <span className="sr-only">Wallet menu</span>
              <Wallet size={16} aria-hidden="true" />
            </>
          }
          items={["Portfolio", "Positions", "Activity"].map((label) => ({
            label,
            onSelect: () => setSection(label),
          }))}
        />
      </div>
      <output className="text-sm text-sh-muted">{section}</output>
    </div>
  );
}
