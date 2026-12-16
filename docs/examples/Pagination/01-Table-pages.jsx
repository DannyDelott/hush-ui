import React, { useState } from "react";
import { Pagination, Table } from "../../../src/index.tsx";

const names = ["Bitcoin", "Cardano", "Ethereum", "Litecoin", "Solana"];

export default function Example() {
  const [page, setPage] = useState(1);
  const start = (page - 1) * 2;
  return (
    <div className="grid w-full min-w-0 gap-3">
      <Table label="Assets">
        <thead>
          <tr>
            <th scope="col">#</th>
            <th scope="col">Asset</th>
          </tr>
        </thead>
        <tbody>
          {names.slice(start, start + 2).map((name, index) => (
            <tr key={name}>
              <td>{start + index + 1}</td>
              <th scope="row">{name}</th>
            </tr>
          ))}
        </tbody>
      </Table>
      <Pagination
        label="Asset pages"
        page={page}
        pageCount={Math.ceil(names.length / 2)}
        onPageChange={setPage}
      />
    </div>
  );
}
