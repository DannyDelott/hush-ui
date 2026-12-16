import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Theme,
  Card,
  Button,
  IconButton,
  Badge,
  Input,
  AmountInput,
  SegmentedControl,
  Skeleton,
  formatUnits,
  shortenAddress,
} from "./src/index.tsx";
import "./src/style.css";

function Gallery({ mode }) {
  const [unit, setUnit] = useState("Units");
  const [amount, setAmount] = useState("12.50");
  const [query, setQuery] = useState("");
  return (
    <section aria-label={mode}>
      <Theme mode={mode} className="gallery">
        <article>
          <header>
            <h1>Hush UI</h1>
            <small>{mode === "dark" ? "Dark" : "Light"} theme</small>
          </header>
          <Card className="stack">
            <div className="row">
              <h2>Amount</h2>
              <SegmentedControl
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
              asset="TOKEN"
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
          <Card className="stack">
            <div className="row">
              <h2>Controls</h2>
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
            <div className="actions">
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
            <div className="actions">
              <Badge>Default</Badge>
              <Badge tone="success">Active</Badge>
              <Badge tone="warning">Pending</Badge>
              <Badge tone="error">Failed</Badge>
            </div>
            <Skeleton style={{ width: "65%" }} />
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
