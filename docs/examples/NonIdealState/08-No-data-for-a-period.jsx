import React, { useState } from "react";
import { CalendarDays } from "lucide-react";
import { Button, NonIdealState } from "../../../src/index.tsx";
export default function Example() {
  const [all, setAll] = useState(false);
  return all ? (
    <div className="grid justify-items-center gap-3">
      <output>12 reports</output>
      <Button variant="secondary" onClick={() => setAll(false)}>
        This week
      </Button>
    </div>
  ) : (
    <NonIdealState
      icon={<CalendarDays strokeWidth={1.5} />}
      title="No reports this week"
      action={
        <Button variant="secondary" onClick={() => setAll(true)}>
          View all dates
        </Button>
      }
    />
  );
}
