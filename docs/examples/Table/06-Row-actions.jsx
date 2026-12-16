import React, { useState } from "react";
import { Dropdown, Table } from "../../../src/index.tsx";

export default function Example() {
  const [primary, setPrimary] = useState("Daily");
  return (
    <Table label="Account preferences">
      <thead>
        <tr>
          <th scope="col">Account</th>
          <th scope="col" className="text-end">
            Actions
          </th>
        </tr>
      </thead>
      <tbody>
        {["Daily", "Savings"].map((name) => (
          <tr key={name}>
            <th scope="row">
              {name}
              {name === primary && (
                <small className="block text-[var(--sh-muted)]">Primary</small>
              )}
            </th>
            <td className="text-end">
              <Dropdown
                trigger={
                  <>
                    <span className="sr-only">Manage {name}</span>
                    <span aria-hidden="true">•••</span>
                  </>
                }
                items={[
                  {
                    label: "Set as primary",
                    disabled: name === primary,
                    onSelect: () => setPrimary(name),
                  },
                  {
                    label: "Clear primary",
                    disabled: name !== primary,
                    onSelect: () => setPrimary(null),
                  },
                ]}
              />
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}
