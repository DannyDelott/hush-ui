import React, { useState } from "react";
import { Select } from "../../../src/index.tsx";

export default function Example() {
  const [order, setOrder] = useState("a");
  const files = ["Agenda", "Budget", "Notes"];
  if (order === "z") files.reverse();
  return (
    <div className="grid w-full max-w-80 gap-3">
      <label className="grid gap-2">
        Sort files
        <Select
          value={order}
          onChange={(event) => setOrder(event.target.value)}
        >
          <option value="a">A to Z</option>
          <option value="z">Z to A</option>
        </Select>
      </label>
      <ol>
        {files.map((file) => (
          <li key={file}>{file}</li>
        ))}
      </ol>
    </div>
  );
}
