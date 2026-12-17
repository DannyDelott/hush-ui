import React, { useState } from "react";
import { Checkbox } from "../../../src/index.tsx";

export default function Example() {
  const assets = ["ETH", "USDC"];
  const [selected, setSelected] = useState([]);
  return (
    <div className="grid">
      <Checkbox
        align="center"
        checked={selected.length === assets.length}
        onChange={(event) => setSelected(event.target.checked ? assets : [])}
      >
        All assets
      </Checkbox>
      <div className="grid pl-5">
        {assets.map((asset) => (
          <Checkbox
            align="center"
            key={asset}
            checked={selected.includes(asset)}
            onChange={(event) =>
              setSelected(
                event.target.checked
                  ? [...selected, asset]
                  : selected.filter((item) => item !== asset),
              )
            }
          >
            {asset}
          </Checkbox>
        ))}
      </div>
    </div>
  );
}
