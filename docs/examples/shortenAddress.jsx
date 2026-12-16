import React, { useId, useState } from "react";
import { shortenAddress } from "../../src/format.ts";

export default function Example() {
  const id = useId();
  const [head, setHead] = useState(6);
  const address = "0x1234567890abcdef1234567890abcdef12345678";
  return (
    <div className="grid gap-3 text-center">
      <label htmlFor={id}>
      Prefix length · {head}
      </label>
      <input id={id}
        type="range"
        min="2"
        max="10"
        value={head}
        onChange={(event) => setHead(event.target.valueAsNumber)}
      />
      <output htmlFor={id} className="font-mono text-lg">
        {shortenAddress(address, head)}
      </output>
    </div>
  );
}
