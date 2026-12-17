import React from "react";
import { Checkbox } from "../../src/index.tsx";

export default function Example() {
  return (
    <div className="max-w-64">
      <Checkbox name="withdrawal" align="top">
        I understand that withdrawals go to this address
      </Checkbox>
    </div>
  );
}
