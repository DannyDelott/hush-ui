import React from "react";
import { Text } from "../../../src/index.tsx";

export default function Example() {
  return (
    <Text as="p" role="status" variant="note" className="w-full">
      Scores are unavailable. Configure a season and policy, then wait for the
      worker refresh.
    </Text>
  );
}
