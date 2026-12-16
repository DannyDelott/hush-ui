import React, { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "../../../src/index.tsx";

export default function Example() {
  const [list, setList] = useState(false);
  return (
    <Button variant="ghost" className="group" onClick={() => setList(!list)}>
      {list ? (
        <>
          ETH / USDC
          <ArrowRight
            aria-hidden="true"
            size={14}
            className="motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5"
          />
        </>
      ) : (
        <>
          <ArrowLeft
            aria-hidden="true"
            size={14}
            className="motion-safe:transition-transform motion-safe:group-hover:-translate-x-0.5"
          />
          All pools
        </>
      )}
    </Button>
  );
}
