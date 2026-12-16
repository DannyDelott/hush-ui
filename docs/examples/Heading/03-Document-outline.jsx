import React from "react";
import { Heading, Text } from "../../../src/index.tsx";

export default function Example() {
  return (
    <div className="grid w-full max-w-sm gap-3">
      <Heading level={2} size="lg">
        Security
      </Heading>
      <Heading level={3} size="sm">
        Active sessions
      </Heading>
      <Text as="p" muted>
        Review the devices that have access to your account.
      </Text>
    </div>
  );
}
