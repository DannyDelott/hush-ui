import React, { useState } from "react";
import { Button, Stats, ValueChange } from "../../../src/index.tsx";

export default function Example() {
  const [price, setPrice] = useState(53.6833);
  const [volume, setVolume] = useState(104250);
  return (
    <div className="grid w-full justify-items-center gap-4">
      <Stats>
        <Stats.Item
          label="Price"
          value={<ValueChange value={price}>{price.toFixed(4)}</ValueChange>}
        />
        <Stats.Item
          label="24h Volume"
          value={
            <ValueChange value={volume}>
              ${volume.toLocaleString("en-US")}
            </ValueChange>
          }
        />
      </Stats>
      <div className="flex flex-wrap justify-center gap-2">
        <Button
          variant="secondary"
          onClick={() => setPrice(price === 53.6833 ? 53.2511 : 53.6833)}
        >
          Update price
        </Button>
        <Button variant="secondary" onClick={() => setVolume(volume + 125)}>
          Update volume
        </Button>
      </div>
    </div>
  );
}
