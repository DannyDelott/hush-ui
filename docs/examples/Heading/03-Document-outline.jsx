import React from "react";
import { Card, Heading, Text } from "../../../src/index.tsx";

const sol = "./tokens/sol.png";

export default function Example() {
  return (
    <Card flush className="w-full max-w-sm">
      <Card.Header>
        <Heading level={2} size="sm">
          Fund Wallet
        </Heading>
      </Card.Header>
      <div className="grid justify-items-center px-6 py-12 text-center">
        <img src={sol} alt="" width={48} height={48} />
        <Heading level={3} size="sm" className="mt-5">
          Coming soon
        </Heading>
        <Text as="p" muted className="mt-3">
          Transfers from Solana are not available on this route yet.
        </Text>
      </div>
    </Card>
  );
}
