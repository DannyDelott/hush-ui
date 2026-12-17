import React, { useState } from "react";
import { Plus } from "lucide-react";
import { PageHeader, Button, Dialog, Stats } from "../../../src/index.tsx";

export default function Example() {
  const [open, setOpen] = useState(false);
  return (
    <div className="grid w-full min-w-0 gap-5">
      <PageHeader
        variant="compact"
        title="All Pools"
        actions={
          <Button variant="secondary" onClick={() => setOpen(true)}>
            <Plus size={15} aria-hidden="true" /> Provide liquidity
          </Button>
        }
      />
      <Stats aria-label="All pools summary">
        <Stats.Item label="TVL" value="$1.22M" />
        <Stats.Item label="24H Volume" value="$118.31K" />
        <Stats.Item label="7D Volume" value="$828.60K" />
        <Stats.Item label="7D Fees" value="$888.58" />
      </Stats>
      <Dialog title="Provide liquidity" open={open} onOpenChange={setOpen}>
        <p>Connect a wallet to select a pool.</p>
      </Dialog>
    </div>
  );
}
