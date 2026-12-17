import React, { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "../../../src/index.tsx";

export default function Example() {
  const [list, setList] = useState(false);
  return (
    <Button variant="ghost" onClick={() => setList(!list)}>
      {list ? (
        <>
          ETH / USDC
          <ArrowRight aria-hidden="true" size={14} />
        </>
      ) : (
        <>
          <ArrowLeft aria-hidden="true" size={14} />
          All pools
        </>
      )}
    </Button>
  );
}
