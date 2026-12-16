import React from "react";
import { Card } from "../../../src/index.tsx";

export default function Example() {
  return (
    <Card className="grid w-full max-w-sm gap-3">
      <Card.Header>
        <Card.Title>API keys</Card.Title>
      </Card.Header>
      {["Active", "Revoked", "Expired"].map((status, index) => (
        <div key={status} className="flex items-center justify-between gap-3">
          <span>Key {index + 1}</span>
          <span
            className={
              status === "Active"
                ? "sh-chip border-sh-success/25 bg-sh-success/5 text-sh-success"
                : "sh-chip border-sh-error/25 bg-sh-error/5 text-sh-error"
            }
          >
            {status}
          </span>
        </div>
      ))}
    </Card>
  );
}
