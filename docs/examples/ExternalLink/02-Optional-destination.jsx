import React, { useState } from "react";
import { Checkbox, ExternalLink } from "../../../src/index.tsx";

export default function Example() {
  const [available, setAvailable] = useState(false);
  return (
    <div className="grid justify-items-start gap-3">
      <Checkbox
        checked={available}
        onChange={(event) => setAvailable(event.target.checked)}
      >
        Show network website
      </Checkbox>
      <ExternalLink href={available ? "https://ethereum.org/" : null}>
        Ethereum
      </ExternalLink>
    </div>
  );
}
