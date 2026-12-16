import React, { useState } from "react";
import { Pagination, Table } from "../../../src/index.tsx";

const batches = {
  start: { name: "January", pending: 3, completed: 14, next: "a7" },
  a7: { name: "February", pending: 1, completed: 22, next: "k2" },
  k2: { name: "March", pending: 0, completed: 8, next: null },
};

export default function Example() {
  const [history, setHistory] = useState(["start"]);
  const batch = batches[history.at(-1)];
  return (
    <div className="grid min-w-0 w-full overflow-hidden rounded-3xl border border-sh-edge bg-sh-panel">
      <Table label="Report status">
        <thead>
          <tr>
            <th scope="col">Month</th>
            <th scope="col">Pending</th>
            <th scope="col">Completed</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">{batch.name}</th>
            <td>{batch.pending}</td>
            <td>{batch.completed}</td>
          </tr>
        </tbody>
      </Table>
      <Pagination
        page={history.length}
        hasNext={batch.next !== null}
        onPageChange={(page) =>
          setHistory(
            page < history.length
              ? history.slice(0, page)
              : [...history, batch.next],
          )
        }
      />
    </div>
  );
}
