import React, { useState } from "react";
import { Heading, Progress, Text } from "../../../src/index.tsx";

export default function Example() {
  const [percent, setPercent] = useState(65);
  return (
    <div className="flex w-full max-w-80 flex-col items-center text-center">
      <div className="mb-[calc(1.5*var(--sh-unit))] flex items-center [&>.sh-ring]:w-[calc(6*var(--sh-unit))] [&>.sh-ring]:text-[18px]">
        <Progress
          variant="ring"
          label="Estimated transaction progress"
          value={percent}
        />
      </div>
      <Heading level={3} size="sm" className="mb-2">
        {percent === 100 ? "Transfer complete" : "Sending 25 USDC"}
      </Heading>
      <Text as="p" muted className="min-h-[3lh]">
        {percent === 100
          ? "The network confirmed your transfer."
          : "Waiting for the network to confirm your transfer."}
      </Text>
      <input
        className="w-full accent-sh-primary"
        type="range"
        aria-label="Estimated percentage"
        value={percent}
        onChange={(event) => setPercent(event.target.valueAsNumber)}
      />
    </div>
  );
}
