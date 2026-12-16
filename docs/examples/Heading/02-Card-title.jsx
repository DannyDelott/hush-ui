import React from "react";
import { Card, Heading, Text } from "../../../src/index.tsx";

export default function Example() {
  return (
    <Card className="w-full max-w-sm">
      <Heading size="title">Your Bridging History</Heading>
      <Text variant="caption" muted className="mt-1 block">
        3 in the last 30 days
      </Text>
    </Card>
  );
}
