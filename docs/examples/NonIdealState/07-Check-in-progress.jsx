import React from "react";
import { NonIdealState } from "../../../src/index.tsx";

export default function Example() {
  return (
    <div aria-busy="true" className="w-full">
      <NonIdealState
        variant="card"
        label="Asset registry"
        title="Loading registered assets"
        description="We are checking the registry for assets you can trade or receive."
      />
    </div>
  );
}
