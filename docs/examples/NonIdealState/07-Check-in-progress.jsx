import React from "react";
import { NonIdealState, Spinner } from "../../../src/index.tsx";
export default function Example() {
  return (
    <NonIdealState
      variant="card"
      label="Permissions"
      title="Checking access"
      description="Please wait while we verify your account."
      action={<Spinner label="Checking access" />}
    />
  );
}
