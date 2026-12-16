import React from "react";
import { Card, Heading, Text } from "../../../src/index.tsx";

export default function Example() {
  return (
    <Card className="grid w-full max-w-sm gap-3">
      <Heading size="title">Notifications</Heading>
      <Text as="p" muted>
        Choose which updates you want to receive.
      </Text>
    </Card>
  );
}
