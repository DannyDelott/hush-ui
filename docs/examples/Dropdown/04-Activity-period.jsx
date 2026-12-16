import React, { useState } from "react";
import { CalendarDays, ChevronDown } from "lucide-react";
import { Dropdown } from "../../../src/index.tsx";

const periods = ["Last 24 Hours", "Current Season", "Previous Season"];

export default function Example() {
  const [period, setPeriod] = useState(periods[1]);
  return (
    <Dropdown
      trigger={
        <>
          <CalendarDays size={15} aria-hidden="true" />
          {period}
          <ChevronDown size={14} aria-hidden="true" />
        </>
      }
      items={periods.map((label) => ({
        label,
        onSelect: () => setPeriod(label),
      }))}
    />
  );
}
