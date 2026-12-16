import React, { useState } from "react";
import { TimeAgo, Tooltip } from "../../../src/index.tsx";

export default function Example() {
  const [now] = useState(() => Date.now());
  const events = [
    { name: "Collect", date: now - 600000 },
    { name: "Decrease", date: now - 7200000 },
    { name: "Increase", date: now - 172800000 },
  ];
  return (
    <ol className="grid w-full max-w-sm divide-y divide-sh-tint text-sm">
      {events.map(({ name, date }) => (
        <li
          key={name}
          className="flex min-h-14 flex-wrap items-center justify-between gap-2"
        >
          <span>{name}</span>
          <Tooltip
            label={new Date(date).toLocaleString("en-US", {
              dateStyle: "medium",
              timeStyle: "long",
            })}
          >
            <span
              tabIndex={0}
              className="cursor-help text-right text-sh-muted tabular-nums [&_time]:pointer-events-none"
            >
              <TimeAgo date={date} />
            </span>
          </Tooltip>
        </li>
      ))}
    </ol>
  );
}
