import React from "react";
import { Checkbox, Text } from "../../../src/index.tsx";

export default function Example() {
  return (
    <Checkbox name="withdrawal">
      <Text variant="note" className="text-sh-label">
        I understand that withdrawals go to this address
      </Text>
    </Checkbox>
  );
}
