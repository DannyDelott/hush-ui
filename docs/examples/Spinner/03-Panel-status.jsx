import React from "react";
import { Spinner, Card } from "../../../src/index.tsx";
export default function Example() {
  return (
    <Card className="flex items-center gap-3">
      <Spinner label="Checking network" />
      <span aria-hidden="true">Checking network…</span>
    </Card>
  );
}
