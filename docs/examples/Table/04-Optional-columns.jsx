import React, { useState } from "react";
import { Badge, Table } from "../../../src/index.tsx";

export default function Example() {
  const [showDate, setShowDate] = useState(true);
  return (
    <div className="grid w-full min-w-0 gap-3">
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={showDate}
          onChange={(event) => setShowDate(event.target.checked)}
        />
        Show date
      </label>
      <Table label="Requests">
        <thead>
          <tr>
            <th scope="col">Request</th>
            {showDate && <th scope="col">Date</th>}
            <th scope="col">Status</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">#112</th>
            {showDate && <td>June 17</td>}
            <td>
              <Badge tone="warning">Pending</Badge>
            </td>
          </tr>
          <tr>
            <th scope="row">#111</th>
            {showDate && <td>June 16</td>}
            <td>
              <Badge tone="success">Complete</Badge>
            </td>
          </tr>
        </tbody>
      </Table>
    </div>
  );
}
