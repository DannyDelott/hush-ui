import React, { useState } from "react";
import { Select } from "../../../src/index.tsx";

const accounts = [
  { address: "0x32…16", points: 810, volume: 6400, deposits: 2800 },
  { address: "0x94…08", points: 580, volume: 1250, deposits: 3600 },
  { address: "0x81…64", points: 450, volume: 9200, deposits: 1700 },
];

export default function Example() {
  const [metric, setMetric] = useState("points");
  const ranked = [...accounts].sort((a, b) => b[metric] - a[metric]);
  return (
    <div className="grid w-full max-w-80 gap-3">
      <label className="text-[calc(0.75*var(--sh-unit))] leading-[1.35]">
        Rank by{" "}
        <Select
          value={metric}
          onChange={(event) => setMetric(event.target.value)}
        >
          <option value="points">Total points</option>
          <option value="volume">Swap volume</option>
          <option value="deposits">LP deposits</option>
        </Select>
      </label>
      <ol className="divide-y divide-sh-tint tabular-nums">
        {ranked.map((account) => (
          <li className="flex justify-between py-3" key={account.address}>
            <span className="text-sh-muted">{account.address}</span>
            <span>
              {metric === "points" ? "" : "$"}
              {account[metric].toLocaleString("en-US")}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
