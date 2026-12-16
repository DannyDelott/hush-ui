import React, { useState } from "react";
import { shortenAddress } from "../../src/index.tsx";

export default function Example() {
  const [head, setHead] = useState(6);
  const address = "0x1234567890abcdef1234567890abcdef12345678";
  return (
    <label className="grid gap-3 text-center">
      Prefix length · {head}
      <input
        type="range"
        min="2"
        max="10"
        value={head}
        onChange={(event) => setHead(event.target.valueAsNumber)}
      />
      <output className="font-mono text-lg">
        {shortenAddress(address, head)}
      </output>
    </label>
  );
}
