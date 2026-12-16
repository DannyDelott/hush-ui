import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Theme,
  Card,
  Button,
  IconButton,
  Badge,
  Chip,
  AssetButton,
  Input,
  AmountInput,
  RadioGroup,
  Skeleton,
  formatUnits,
  shortenAddress,
} from "./src/index.tsx";
import "./app.css";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";

function Gallery({ mode }) {
  const [selected, setSelected] = useState(["ETH"]);
  const [unit, setUnit] = useState("Units");
  const [amount, setAmount] = useState("12.50");
  const [query, setQuery] = useState("");
  return (
    <section className="min-w-0" aria-label={mode}>
      <Theme mode={mode} className="min-h-screen p-[clamp(16px,4vw,72px)]">
        <article className="mx-auto grid min-w-0 max-w-[440px] gap-6">
          <header className="flex flex-wrap items-center justify-between gap-2.5">
            <h1 className="text-2xl font-semibold tracking-tight">Hush UI</h1>
            <small>{mode === "dark" ? "Dark" : "Light"} theme</small>
          </header>
          <Card className="grid grid-cols-1 content-start gap-4">
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <h2 className="text-[15px] font-medium">Amount</h2>
              <RadioGroup
                label="Display"
                options={["Units", "Base units"].map((value) => ({
                  value,
                  label: value,
                }))}
                value={unit}
                onChange={setUnit}
              />
            </div>
            <AmountInput
              label="Quantity"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              asset={
                <AssetButton
                  icon={<img src={usdc} alt="" />}
                  showChevron={false}
                  disabled
                >
                  USDC
                </AssetButton>
              }
              hint={
                unit === "Units"
                  ? formatUnits(125000000n, 6) + " available"
                  : "125000000 base units available"
              }
            />
            <Button size="xl" onClick={() => setAmount("")} disabled={!amount}>
              Clear amount
            </Button>
          </Card>
          <Card className="grid grid-cols-1 content-start gap-4">
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <h2 className="text-[15px] font-medium">Controls</h2>
              <IconButton
                aria-label="Reset search"
                variant="secondary"
                size="sm"
                onClick={() => setQuery("")}
              >
                <svg
                  aria-hidden="true"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  stroke="currentColor"
                  fill="none"
                >
                  <path d="M2 2v5h5M2 7a6 6 0 1 1 1 5" />
                </svg>
              </IconButton>
            </div>
            <Input
              type="search"
              aria-label="Search"
              placeholder="Search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <div className="flex flex-wrap gap-2">
              <Button
                onClick={() => setQuery(shortenAddress("0123456789abcdef"))}
              >
                Primary
              </Button>
              <Button variant="secondary" onClick={() => setQuery("")}>
                Secondary
              </Button>
              <Button disabled>Disabled</Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {["ETH", "SOL"].map((symbol) => (
                <Chip
                  key={symbol}
                  pressed={selected.includes(symbol)}
                  onPressedChange={(pressed) =>
                    setSelected((prev) =>
                      pressed
                        ? [...prev, symbol]
                        : prev.filter((item) => item !== symbol),
                    )
                  }
                >
                  {symbol}
                </Chip>
              ))}
              <Badge>Default</Badge>
              <Badge tone="success">Active</Badge>
              <Badge tone="warning">Pending</Badge>
              <Badge tone="error">Failed</Badge>
            </div>
            <Skeleton className="w-[65%]" />
          </Card>
        </article>
      </Theme>
    </section>
  );
}
createRoot(document.querySelector("main")).render(
  <>
    {["dark", "light"].map((mode) => (
      <Gallery key={mode} mode={mode} />
    ))}
  </>,
);
