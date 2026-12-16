import React, { useState } from "react";
import { AssetIcon, Checkbox } from "../../../src/index.tsx";
import link from "cryptocurrency-icons/svg/color/link.svg";

export default function Example() {
  const [artwork, setArtwork] = useState(false);
  return (
    <div className="grid justify-items-center gap-4">
      <AssetIcon symbol="LINK" size="lg" src={artwork ? link : undefined} />
      <Checkbox
        checked={artwork}
        onChange={(event) => setArtwork(event.target.checked)}
      >
        Include artwork
      </Checkbox>
    </div>
  );
}
