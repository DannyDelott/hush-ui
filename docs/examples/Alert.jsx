import React from "react";
import { TriangleAlert } from "lucide-react";
import { Alert } from "../../src/index.tsx";

export default function Example() {
  return (
    <Alert tone="error" variant="panel" icon={<TriangleAlert />}>
      This list is incomplete. The wallet could not read two positions.
    </Alert>
  );
}
