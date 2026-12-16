import React, { useState } from "react";
import { ChevronRight } from "lucide-react";
import { ListRow, AssetIcon, Dialog, IconButton } from "../../../src/index.tsx";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";

const transfers = [
  {
    route: "Ethereum → Solana",
    amount: "25 USDC",
    status: "On the way",
    time: "1m ago",
  },
  {
    route: "Solana → Ethereum",
    amount: "40 USDC",
    status: "Arrived",
    time: "2h ago",
  },
];

export default function Example() {
  const [selected, select] = useState(null);
  return (
    <>
      <ul className="w-full max-w-96 divide-y divide-sh-tint">
        {transfers.map((item) => (
          <li key={item.route}>
            <ListRow
              leading={<AssetIcon symbol="USDC" size="sm" src={usdc} />}
              description={
                <span className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
                  <span className="text-sh-action">{item.status}</span>
                  {item.time}
                </span>
              }
              trailing={
                <IconButton
                  aria-label={"View transfer from " + item.route}
                  variant="ghost"
                  size="sm"
                  aria-haspopup="dialog"
                  onClick={() => select(item)}
                >
                  <ChevronRight size={16} aria-hidden="true" />
                </IconButton>
              }
            >
              <span className="block font-semibold">{item.route}</span>
              <span className="text-sh-action">{item.amount}</span>
            </ListRow>
          </li>
        ))}
      </ul>
      <Dialog
        title="Transfer details"
        open={selected !== null}
        onOpenChange={(open) => {
          if (!open) select(null);
        }}
      >
        {selected && (
          <ListRow description={selected.status} trailing={selected.amount}>
            {selected.route}
          </ListRow>
        )}
      </Dialog>
    </>
  );
}
