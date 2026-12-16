import React from "react";
import { AssetButton, Dialog, SearchInput } from "../src/index.tsx";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import btc from "cryptocurrency-icons/svg/color/btc.svg";
import sol from "cryptocurrency-icons/svg/color/sol.svg";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";

const pickerAssets = [
  {
    symbol: "ETH",
    name: "Ethereum",
    icon: eth,
    balance: "12.345678",
    value: "$24,691.36",
  },
  {
    symbol: "BTC",
    name: "Bitcoin",
    icon: btc,
    balance: "0.75",
    value: "$60,000.00",
  },
  {
    symbol: "SOL",
    name: "Solana",
    icon: sol,
    balance: "42",
    value: "$8,400.00",
  },
  {
    symbol: "USDC",
    name: "USD Coin",
    icon: usdc,
    balance: "42",
    value: "$42.00",
  },
];

export function TokenPicker({ symbol, onSelect }) {
  const asset = pickerAssets.find((item) => item.symbol === symbol);
  const [query, search] = React.useState("");
  const [open, setOpen] = React.useState(false);
  const field = React.useRef(null);
  React.useEffect(() => {
    if (open) field.current.focus();
    else search("");
  }, [open]);
  const matches = pickerAssets.filter(({ symbol, name }) =>
    (symbol + " " + name).toLowerCase().includes(query.trim().toLowerCase()),
  );
  function choose(item) {
    onSelect(item.symbol);
    setOpen(false);
  }
  return (
    <>
      <AssetButton
        icon={asset && <img alt="" src={asset.icon} />}
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
      >
        {asset?.symbol ?? "Select asset"}
      </AssetButton>
      <Dialog open={open} onOpenChange={setOpen} title="Select Token">
        <SearchInput
          ref={field}
          aria-label="Search tokens"
          placeholder="Search by Name or Symbol"
          value={query}
          onValueChange={search}
        />
        {!query && (
          <div
            role="group"
            aria-label="Popular assets"
            className="flex flex-wrap gap-2 py-3"
          >
            {pickerAssets.map((item) => (
              <AssetButton
                key={item.symbol}
                icon={<img alt="" src={item.icon} />}
                showChevron={false}
                aria-pressed={item === asset}
                onClick={() => choose(item)}
              >
                {item.symbol}
              </AssetButton>
            ))}
          </div>
        )}
        {matches.length > 0 && (
          <h4 className="border-t border-sh-tint pt-4 pb-2 text-xs text-sh-muted">
            Your Tokens
          </h4>
        )}
        {matches.map((item) => (
          <button
            key={item.symbol}
            className="group flex min-h-14 w-full cursor-pointer items-center gap-3 border-b border-sh-tint py-3.5 text-left last:border-b-0 hover:bg-sh-text/[0.04] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-sh-ring motion-safe:transition-colors motion-safe:duration-400 motion-safe:ease-[ease] motion-safe:hover:transition-none"
            type="button"
            aria-pressed={item === asset}
            onClick={() => choose(item)}
          >
            <img src={item.icon} alt="" width="32" height="32" />
            <span className="flex-1 font-semibold">
              {item.symbol}
              <small className="block font-normal text-sh-muted">
                {item.name}
              </small>
            </span>
            <span className="text-right tabular-nums text-sh-label group-hover:text-sh-text motion-safe:transition-colors motion-safe:duration-400 motion-safe:ease-[ease] motion-safe:group-hover:transition-none">
              {item.balance}
              <small className="block text-sh-muted">{item.value}</small>
            </span>
          </button>
        ))}
        {!matches.length && <p role="status">No tokens found.</p>}
      </Dialog>
    </>
  );
}
