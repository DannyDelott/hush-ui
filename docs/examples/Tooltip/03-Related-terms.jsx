import React from "react";
import { Tooltip } from "../../../src/index.tsx";
export default function Example() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <Tooltip label="The amount you can use now.">Available</Tooltip>
      <Tooltip label="The amount reserved until confirmation.">Pending</Tooltip>
    </div>
  );
}
