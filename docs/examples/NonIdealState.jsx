import React from "react";
import { Trophy } from "lucide-react";
import { NonIdealState } from "../../src/index.tsx";

export default function Example() {
  return (
    <div className="w-full rounded-3xl bg-[var(--sh-panel)]">
      <NonIdealState
        icon={<Trophy strokeWidth={1.5} />}
        title="Scores are unavailable."
        description="Configure a season and policy, then wait for the worker refresh."
      />
    </div>
  );
}
