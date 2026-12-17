import React, { useState } from "react";
import {
  AssetButton,
  AssetLabel,
  Dialog,
  ListRow,
} from "../../../src/index.tsx";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";

const sol = "./tokens/sol.png";

const networks = [
  { symbol: "Ethereum", src: eth },
  { symbol: "Solana", src: sol },
];

export default function Example() {
  const [network, setNetwork] = useState(networks[0]);
  const [open, setOpen] = useState(false);
  return (
    <>
      <AssetButton
        aria-expanded={open}
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
      >
        <AssetLabel symbol="USDC" src={usdc} network={network} size="sm" />
      </AssetButton>
      <Dialog title="Select asset" open={open} onOpenChange={setOpen}>
        {networks.map((item) => (
          <ListRow
            as="button"
            variant="asset"
            key={item.symbol}
            description={
              <span aria-hidden="true" className="pl-8">
                {item.symbol}
              </span>
            }
            onClick={() => {
              setNetwork(item);
              setOpen(false);
            }}
          >
            <AssetLabel symbol="USDC" src={usdc} network={item} size="sm" />
          </ListRow>
        ))}
      </Dialog>
    </>
  );
}
