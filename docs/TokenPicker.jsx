import React from "react";
import {
  AssetButton,
  AssetIcon,
  Chip,
  Dialog,
  ListRow,
  SearchInput,
} from "../src/index.tsx";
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
          <SearchInput
            variant="picker"
            autoComplete="off"
            ref={field}
            aria-label="Search tokens"
            placeholder="Search by Name or Symbol"
            value={query}
            onValueChange={search}
          />
        </div>
        {!query && (
          <div
            role="group"
            aria-label="Popular assets"
            className="flex shrink-0 flex-wrap gap-[calc(.5*var(--sh-unit))] px-[calc(1.25*var(--sh-unit))] pb-[calc(.75*var(--sh-unit))]"
          >
            {pickerAssets.map((item) => (
              <Chip key={item.symbol} onClick={() => choose(item)}>
                <img alt="" src={item.icon} />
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
            <ListRow
              key={item.symbol}
              as="button"
              variant="asset"
              aria-pressed={item === asset}
              onClick={() => choose(item)}
              leading={
                <span aria-hidden="true">
                  <AssetIcon symbol={item.symbol} src={item.icon} />
                </span>
              }
              description={item.name}
              trailing={
                <>
                  {item.balance}
                  <small>{item.value}</small>
                </>
              }
            >
              {item.symbol}
            </ListRow>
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
