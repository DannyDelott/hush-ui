import React from "react";
import { NonIdealState } from "../../../src/index.tsx";
export default function Example() {
  return (
    <NonIdealState
      variant="card"
      label="404"
      title="Page not found"
      description="The page may have moved or the address may be incorrect."
      action={
        <a className="underline underline-offset-4" href="./">
          Return home
        </a>
      }
    />
  );
}
