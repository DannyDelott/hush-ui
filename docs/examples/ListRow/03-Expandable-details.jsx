import React from "react";
import { Disclosure, ListRow } from "../../../src/index.tsx";

export default function Example() {
  return (
    <Disclosure
      summary="1 ETH = 2,500 USDC"
      className="w-full max-w-96 text-sm"
    >
      <ListRow trailing="0.01%">
        <span className="text-sh-muted">Price Impact</span>
      </ListRow>
      <ListRow trailing="0.05%">
        <span className="text-sh-muted">Swap Fee</span>
      </ListRow>
    </Disclosure>
  );
}
