import React from "react";
import { Card, Heading, Text } from "../../../src/index.tsx";
import sol from "cryptocurrency-icons/svg/color/sol.svg";

export default function Example() {
  return (
    <Card className="w-full max-w-sm p-0">
      <Heading
        level={2}
        size="sm"
        className="flex min-h-[68px] items-center border-b border-sh-tint px-[22px]"
      >
        Fund Wallet
      </Heading>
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
