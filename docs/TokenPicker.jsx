import React from "react";
import { Search } from "lucide-react";
import { AssetButton, Chip, Dialog } from "../src/index.tsx";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import btc from "cryptocurrency-icons/svg/color/btc.svg";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";

const sol = "./tokens/sol.png";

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
        empty={!asset}
        aria-label={asset ? undefined : "Select token"}
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
      >
        {asset?.symbol ?? "Select"}
      </AssetButton>
      <Dialog
        divided
        variant="fullscreen"
        open={open}
        onOpenChange={setOpen}
        title="Select Token"
      >
        <div className="shrink-0 px-[calc(1.25*var(--sh-unit))] pt-[calc(1.25*var(--sh-unit))] pb-[var(--sh-unit)]">
          <label className="flex min-h-11 items-center gap-[calc(.625*var(--sh-unit))] rounded-[20px] border border-transparent bg-sh-fill px-[calc(.875*var(--sh-unit))] text-sh-muted hover:bg-sh-hover focus-within:border-[var(--sh-field-line)]">
            <Search size={14} aria-hidden="true" />
            <input
              type="search"
              autoComplete="off"
              ref={field}
              aria-label="Search tokens"
              placeholder="Search by Name or Symbol"
              value={query}
              onChange={(event) => search(event.target.value)}
              className="min-w-0 flex-1 bg-transparent text-base leading-normal text-sh-strong outline-none placeholder:text-sh-muted min-[800px]:text-[calc(.875*var(--sh-unit))] [&::-webkit-search-cancel-button]:appearance-none"
            />
          </label>
        </div>
        {!query && (
          <div
            role="group"
            aria-label="Popular assets"
            className="flex shrink-0 flex-wrap gap-[calc(.5*var(--sh-unit))] px-[calc(1.25*var(--sh-unit))] pb-[calc(.75*var(--sh-unit))]"
          >
            {pickerAssets.map((item) => (
              <Chip key={item.symbol} onClick={() => choose(item)}>
                <img
                  alt=""
                  src={item.icon}
                  className="size-[calc(1.25*var(--sh-unit))]"
                />
                {item.symbol}
              </Chip>
            ))}
          </div>
        )}
        <div className="min-h-0 flex-1 overflow-y-auto border-t border-sh-edge">
          {matches.length > 0 && (
            <h4 className="px-[calc(1.25*var(--sh-unit))] pt-[var(--sh-unit)] pb-[calc(.5*var(--sh-unit))] text-[calc(.75*var(--sh-unit))] leading-[1.35] text-sh-muted">
              Your Tokens
            </h4>
          )}
          {matches.map((item) => (
            <button
              key={item.symbol}
              className="group flex min-h-[calc(3.5*var(--sh-unit))] w-full cursor-pointer items-center gap-[calc(.75*var(--sh-unit))] border-b border-sh-text/[.06] px-[calc(1.25*var(--sh-unit))] py-[calc(.875*var(--sh-unit))] text-[calc(.875*var(--sh-unit))] text-left last:border-b-0 hover:bg-sh-text/[0.04] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-sh-ring motion-safe:transition-colors motion-safe:duration-400 motion-safe:ease-[ease] motion-safe:hover:transition-none"
              type="button"
              aria-pressed={item === asset}
              onClick={() => choose(item)}
            >
              <img
                src={item.icon}
                alt=""
                className="size-[calc(2*var(--sh-unit))]"
              />
              <span className="flex-1 font-semibold">
                {item.symbol}
                <small className="mt-[calc(.25*var(--sh-unit))] block text-[calc(.75*var(--sh-unit))] font-normal text-sh-muted">
                  {item.name}
                </small>
              </span>
              <span className="text-right tabular-nums text-sh-label group-hover:text-sh-text motion-safe:transition-colors motion-safe:duration-400 motion-safe:ease-[ease] motion-safe:group-hover:transition-none">
                {item.balance}
                <small className="mt-[calc(.25*var(--sh-unit))] block text-[calc(.75*var(--sh-unit))] text-sh-muted">
                  {item.value}
                </small>
              </span>
            </button>
          ))}
          {!matches.length && (
            <p role="status" className="py-12 text-center text-sh-label">
              No tokens found.
            </p>
          )}
        </div>
      </Dialog>
    </>
  );
}
