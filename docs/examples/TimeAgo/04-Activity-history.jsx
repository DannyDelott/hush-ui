import React, { useState } from "react";
import { TimeAgo } from "../../../src/index.tsx";

export default function Example() {
  const [now] = useState(() => Date.now());
  const events = [
    { name: "Published", date: now - 600000 },
    { name: "Reviewed", date: now - 7200000 },
    { name: "Created", date: now - 172800000 },
  ];
  return (
    <ol className="grid w-full max-w-72 gap-2">
      {events.map((event) => (
        <li key={event.name} className="flex flex-wrap justify-between gap-2">
          <span>{event.name}</span>
          <TimeAgo date={event.date} />
        </li>
      ))}
    </ol>
  );
}
