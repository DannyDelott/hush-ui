import React, { useState } from "react";
import { Badge, Checkbox, Table } from "../../../src/index.tsx";

export default function Example() {
  const [showDate, setShowDate] = useState(true);
  return (
    <div className="grid w-full min-w-0 gap-3">
      <Checkbox
        checked={showDate}
        onChange={(event) => setShowDate(event.target.checked)}
      >
        Show date
      </Checkbox>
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
            <th scope="row">Withdraw 25 USDC</th>
            {showDate && <td>June 17</td>}
            <td>
              <Badge tone="warning">Pending</Badge>
            </td>
          </tr>
          <tr>
            <th scope="row">Deposit 1 ETH</th>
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
