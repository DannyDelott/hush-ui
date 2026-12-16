import React, { useId, useState } from "react";
import { ChevronsDownUp, ChevronsUpDown } from "lucide-react";
import {
  PageHeader,
  RadioGroup,
  Table,
  IconButton,
} from "../../../src/index.tsx";

const assets = [
  { symbol: "SOL", value: "$650.00", share: 65 },
  { symbol: "USDCx", value: "$350.00", share: 35 },
];

export default function Example() {
  const [view, setView] = useState("chart");
  const [expanded, setExpanded] = useState(true);
  const content = useId();
  return (
    <div className="grid w-full min-w-0 [&_h1]:text-xl [&_h1]:text-sh-muted [&_header]:items-center [&_header>div:first-child]:basis-auto">
      <PageHeader
        title="Assets"
        actions={
          <div className="flex items-center gap-2">
            {expanded && (
              <RadioGroup
                label="Assets view"
                options={[
                  { value: "chart", label: "Chart" },
                  { value: "list", label: "List" },
                ]}
                value={view}
                onChange={setView}
              />
            )}
            <IconButton
              variant="ghost"
              size="sm"
              aria-expanded={expanded}
              aria-controls={content}
              aria-label={expanded ? "Collapse assets" : "Expand assets"}
              onClick={() => setExpanded(!expanded)}
            >
              {expanded ? (
                <ChevronsDownUp size={16} />
              ) : (
                <ChevronsUpDown size={16} />
              )}
            </IconButton>
          </div>
        }
      />
      <div
        id={content}
        inert={!expanded}
        aria-hidden={!expanded}
        className={`grid transition-[grid-template-rows] duration-240 ease-out motion-reduce:transition-none ${expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="pt-5">
            {view === "chart" ? (
              <div className="flex flex-wrap items-center justify-center gap-6">
                <svg
                  viewBox="0 0 100 100"
                  className="size-32 -rotate-90 fill-none stroke-[14px]"
                  aria-hidden="true"
                >
                  <circle cx="50" cy="50" r="42" className="stroke-sh-muted" />
                  <circle
                    cx="50"
                    cy="50"
                    r="42"
                    className="stroke-sh-strong"
                    pathLength="100"
                    strokeDasharray={assets[0].share + " 100"}
                  />
                </svg>
                <ul className="grid gap-2 tabular-nums">
                  {assets.map(({ symbol, share }) => (
                    <li key={symbol} className="flex items-center gap-2">
                      <span className="size-2 rounded-full bg-sh-muted [li:first-child_&]:bg-sh-strong" />
                      {symbol} <span className="ms-auto">{share}%</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <Table label="Wallet assets">
                <thead>
                  <tr>
                    <th scope="col">Asset</th>
                    <th scope="col" className="text-end">
                      Value
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {assets.map(({ symbol, value }) => (
                    <tr key={symbol}>
                      <th scope="row">{symbol}</th>
                      <td className="text-end tabular-nums">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
