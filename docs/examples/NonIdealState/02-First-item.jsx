import React, { useState } from "react";
import { RefreshCw } from "lucide-react";
import { AssetLabel, Button, NonIdealState } from "../../../src/index.tsx";
import eth from "cryptocurrency-icons/svg/color/eth.svg";

export default function Example() {
  const [available, setAvailable] = useState(false);
  return available ? (
    <div role="status">
      <AssetLabel symbol="ETH" src={eth} />
    </div>
  ) : (
    <NonIdealState
      variant="card"
      label="Asset registry"
      title="No assets are registered yet"
      description="Registered assets will appear here with their symbols, precision and addresses."
      action={
        <Button onClick={() => setAvailable(true)}>
          <RefreshCw size={14} aria-hidden="true" />
          Refresh registry
        </Button>
      }
    />
  );
}
