import React from "react";
import { Card, Chip } from "../../../src/index.tsx";

export default function Example() {
  return (
    <Card className="grid w-full max-w-sm gap-3">
      <Card.Header>
        <Card.Title>API keys</Card.Title>
      </Card.Header>
      {["Active", "Revoked", "Expired"].map((status, index) => (
        <div key={status} className="flex items-center justify-between gap-3">
          <span>Key {index + 1}</span>
          <Chip.Label tone={status === "Active" ? "success" : "error"}>
            {status}
          </Chip.Label>
        </div>
      ))}
    </Card>
  );
}
