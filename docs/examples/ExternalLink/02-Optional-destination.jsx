import React, { useState } from "react";
import { ExternalLink } from "../../../src/index.tsx";

export default function Example() {
  const [available, setAvailable] = useState(false);
  return (
    <div className="grid justify-items-start gap-3">
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={available}
          onChange={(event) => setAvailable(event.target.checked)}
        />
        URL available
      </label>
      <ExternalLink href={available ? "https://ethereum.org/" : null}>
        Ethereum
      </ExternalLink>
    </div>
  );
}
