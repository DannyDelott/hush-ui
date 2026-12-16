import React, { useState } from "react";
import {
  Theme,
  Button,
  IconButton,
  AssetButton,
  Badge,
  Input,
  AmountInput,
  Card,
  SegmentedControl,
  Skeleton,
  formatUnits,
  shortenAddress,
} from "../src/index.tsx";

function ThemeExample() {
  const [light, setLight] = useState(false);
  return (
    <Theme
      mode={light ? "light" : "dark"}
      style={{
        padding: 24,
        borderRadius: 24,
        border: "1px solid var(--hu-edge)",
      }}
    >
      <Button onClick={() => setLight(!light)}>
        Use {light ? "dark" : "light"} theme
      </Button>
    </Theme>
  );
}
function ButtonExample() {
  const [saved, setSaved] = useState(false);
  return (
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
      <Button disabled={saved} onClick={() => setSaved(true)}>
        {saved ? "Saved" : "Save changes"}
      </Button>
      <Button
        variant="secondary"
        disabled={!saved}
        onClick={() => setSaved(false)}
      >
        Undo
      </Button>
    </div>
  );
}
function IconButtonExample() {
  const [pinned, setPinned] = useState(false);
  return (
    <IconButton
      aria-label="Favorite"
      aria-pressed={pinned}
      variant={pinned ? "primary" : "secondary"}
      onClick={() => setPinned(!pinned)}
    >
      <svg
        aria-hidden="true"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
        fill={pinned ? "currentColor" : "none"}
      >
        <path d="M12 2 15 9 22 9 16.5 14 18 21 12 17 6 21 7.5 14 2 9 9 9Z" />
      </svg>
    </IconButton>
  );
}
function AssetButtonExample() {
  const [asset, setAsset] = useState("ETH");
  const [open, setOpen] = useState(false);
  return (
    <div style={{ display: "grid", gap: 8, justifyItems: "center" }}>
      <AssetButton aria-expanded={open} onClick={() => setOpen(!open)}>
        {asset}
      </AssetButton>
      {open && (
        <div role="group" aria-label="Choose asset">
          {["ETH", "BTC", "SOL"].map((symbol) => (
            <Button
              key={symbol}
              size="sm"
              variant="ghost"
              aria-pressed={asset === symbol}
              onClick={() => {
                setAsset(symbol);
                setOpen(false);
              }}
            >
              {symbol}
            </Button>
          ))}
        </div>
      )}
    </div>
  );
}
function InputExample() {
  return (
    <label style={{ display: "grid", gap: 8, width: "min(100%, 320px)" }}>
      Account name
      <Input placeholder="Main account" autoComplete="off" />
    </label>
  );
}
function AmountInputExample() {
  const [amount, setAmount] = useState("1.25");
  return (
    <div style={{ width: "min(100%, 380px)" }}>
      <AmountInput
        label="Amount"
        asset="ETH"
        value={amount}
        onChange={(event) => setAmount(event.target.value)}
        hint={formatUnits(3500000000000000000n, 18) + " ETH available"}
      />
    </div>
  );
}
function SegmentedControlExample() {
  const [range, setRange] = useState("1W");
  return (
    <SegmentedControl
      label="Time range"
      value={range}
      onChange={setRange}
      options={["1D", "1W", "1M", "1Y"].map((value) => ({
        value,
        label: value,
      }))}
    />
  );
}
function CardExample() {
  return (
    <Card style={{ width: "min(100%, 320px)" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          justifyContent: "space-between",
          flexWrap: "wrap",
        }}
      >
        <span>Balance</span>
        <Badge tone="success">Available</Badge>
      </div>
      <div style={{ fontSize: 26, marginTop: 16 }}>1.25 ETH</div>
    </Card>
  );
}
function BadgeExample() {
  return (
    <div
      style={{
        display: "flex",
        gap: 8,
        flexWrap: "wrap",
        justifyContent: "center",
      }}
    >
      <Badge>Draft</Badge>
      <Badge tone="warning">Pending</Badge>
      <Badge tone="success">Confirmed</Badge>
      <Badge tone="error">Failed</Badge>
    </div>
  );
}
function SkeletonExample() {
  return (
    <div
      role="status"
      aria-label="Loading balance"
      style={{ width: "min(100%, 280px)", display: "grid", gap: 12 }}
    >
      <Skeleton style={{ width: "38%", height: 14 }} />
      <Skeleton style={{ width: "72%", height: 28 }} />
      <Skeleton style={{ height: 14 }} />
    </div>
  );
}
function formatUnitsExample() {
  const [decimals, setDecimals] = useState(6);
  return (
    <label style={{ display: "grid", gap: 12, textAlign: "center" }}>
      1250000 base units · {decimals} decimals
      <input
        type="range"
        min="0"
        max="9"
        value={decimals}
        onChange={(event) => setDecimals(event.target.valueAsNumber)}
      />
      <output style={{ fontSize: 26 }}>
        {formatUnits(1250000n, decimals)}
      </output>
    </label>
  );
}
function shortenAddressExample() {
  const [head, setHead] = useState(6);
  const address = "0x1234567890abcdef1234567890abcdef12345678";
  return (
    <label style={{ display: "grid", gap: 12, textAlign: "center" }}>
      Prefix length · {head}
      <input
        type="range"
        min="2"
        max="10"
        value={head}
        onChange={(event) => setHead(event.target.valueAsNumber)}
      />
      <output style={{ fontFamily: "monospace", fontSize: 18 }}>
        {shortenAddress(address, head)}
      </output>
    </label>
  );
}
export const entries = [
  {
    Example: ThemeExample,
    name: "Theme",
    group: "Foundations",
    description: "Set light or dark colors for a section of the page.",
    code: 'import { useState } from "react"\nimport { Theme, Button } from "hush-ui"\nimport "hush-ui/style.css"\n\nexport default function Example() {\n  const [light, setLight] = useState(false)\n  return (\n    <Theme mode={light ? "light" : "dark"}\n      style={{ padding: 24, borderRadius: 24, border: "1px solid var(--hu-edge)" }}>\n      <Button onClick={() => setLight(!light)}>\n        Use {light ? "dark" : "light"} theme\n      </Button>\n    </Theme>\n  )\n}',
    props: [
      [
        "mode",
        '"light" | "dark"',
        "Defaults to dark. Nested themes can use a different mode.",
      ],
      ["children", "ReactNode", "Content inside the surface."],
      ["…props", "div props", "Native attributes, classes and styles."],
    ],
    tip: "Import the stylesheet once. Place a Theme around the controls that share a palette.",
    keywords: "color mode css variables tokens provider",
  },
  {
    Example: ButtonExample,
    name: "Button",
    group: "Actions",
    description: "Give the main action more emphasis than secondary actions.",
    code: 'import { useState } from "react"\nimport { Button } from "hush-ui"\n\nexport default function Example() {\n  const [saved, setSaved] = useState(false)\n  return (\n    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>\n      <Button disabled={saved} onClick={() => setSaved(true)}>\n        {saved ? "Saved" : "Save changes"}\n      </Button>\n      <Button variant="secondary" disabled={!saved}\n        onClick={() => setSaved(false)}>\n        Undo\n      </Button>\n    </div>\n  )\n}',
    props: [
      ["variant", '"primary" | "secondary" | "ghost"', "Defaults to primary."],
      [
        "size",
        '"sm" | "md" | "lg" | "xl"',
        "Defaults to lg. Small controls expand on touch screens.",
      ],
      ["type", '"button" | "submit" | "reset"', "Defaults to button."],
      ["…props", "button props", "Native attributes, events and ref."],
    ],
    tip: 'Set type="submit" explicitly when the button submits a form.',
    keywords: "primary secondary ghost submit disabled",
  },
  {
    Example: IconButtonExample,
    name: "IconButton",
    group: "Actions",
    description: "Use a single icon for a familiar action.",
    code: 'import { useState } from "react"\nimport { IconButton } from "hush-ui"\n\nexport default function Example() {\n  const [pinned, setPinned] = useState(false)\n  return (\n    <IconButton aria-label="Favorite" aria-pressed={pinned}\n      variant={pinned ? "primary" : "secondary"}\n      onClick={() => setPinned(!pinned)}>\n      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24"\n        stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"\n        fill={pinned ? "currentColor" : "none"}>\n        <path d="M12 2 15 9 22 9 16.5 14 18 21 12 17 6 21 7.5 14 2 9 9 9Z" />\n      </svg>\n    </IconButton>\n  )\n}',
    props: [
      [
        "aria-label",
        "string",
        "Required. Gives the button an accessible name.",
      ],
      ["children", "ReactNode", "Icon or image."],
      ["variant", '"primary" | "secondary" | "ghost"', "Defaults to primary."],
      [
        "size",
        '"sm" | "md" | "lg" | "xl"',
        "Defaults to lg. Small controls expand on touch screens.",
      ],
      ["type", '"button" | "submit" | "reset"', "Defaults to button."],
      ["…props", "button props", "Native attributes, events and ref."],
    ],
    tip: "Keep the name stable for a toggle. Use aria-pressed to announce the state.",
    keywords: "icon action favorite star toggle",
  },
  {
    Example: AssetButtonExample,
    name: "AssetButton",
    group: "Actions",
    description: "Show the current asset and open a choice of alternatives.",
    code: 'import { useState } from "react"\nimport { AssetButton, Button } from "hush-ui"\n\nexport default function Example() {\n  const [asset, setAsset] = useState("ETH")\n  const [open, setOpen] = useState(false)\n  return (\n    <div style={{ display: "grid", gap: 8, justifyItems: "center" }}>\n      <AssetButton aria-expanded={open} onClick={() => setOpen(!open)}>\n        {asset}\n      </AssetButton>\n      {open && <div role="group" aria-label="Choose asset">\n        {["ETH", "BTC", "SOL"].map(symbol => (\n          <Button key={symbol} size="sm" variant="ghost"\n            aria-pressed={asset === symbol}\n            onClick={() => { setAsset(symbol); setOpen(false) }}>\n            {symbol}\n          </Button>\n        ))}\n      </div>}\n    </div>\n  )\n}',
    props: [
      ["children", "ReactNode", "Asset symbol and optional artwork."],
      ["type", '"button" | "submit" | "reset"', "Defaults to button."],
      ["…props", "button props", "Native attributes, events and ref."],
    ],
    tip: "Provide the choices and selection logic. Keep the full symbol visible.",
    keywords: "token picker select trigger currency symbol",
  },
  {
    Example: InputExample,
    name: "Input",
    group: "Inputs",
    description: "Collect text with a standard HTML input.",
    code: 'import { Input } from "hush-ui"\n\nexport default function Example() {\n  return (\n    <label style={{ display: "grid", gap: 8, width: "min(100%, 320px)" }}>\n      Account name\n      <Input placeholder="Main account" autoComplete="off" />\n    </label>\n  )\n}',
    props: [
      ["type", "string", "Native input type. Defaults to text."],
      [
        "aria-invalid",
        "boolean",
        "Marks an invalid value with an error border.",
      ],
      ["…props", "input props", "Native value, events, constraints and ref."],
    ],
    tip: "Use a label that remains visible after the user enters text.",
    keywords: "text field search form invalid",
  },
  {
    Example: AmountInputExample,
    name: "AmountInput",
    group: "Inputs",
    description: "Pair a decimal text field with an asset and optional hint.",
    code: 'import { useState } from "react"\nimport { AmountInput, formatUnits } from "hush-ui"\n\nexport default function Example() {\n  const [amount, setAmount] = useState("1.25")\n  return (\n    <div style={{ width: "min(100%, 380px)" }}>\n      <AmountInput label="Amount" asset="ETH"\n        value={amount} onChange={event => setAmount(event.target.value)}\n        hint={formatUnits(3500000000000000000n, 18) + " ETH available"} />\n    </div>\n  )\n}',
    props: [
      ["label", "string", "Required. Visible label for the field."],
      [
        "asset",
        "ReactNode",
        "Required. Symbol or asset selector beside the field.",
      ],
      ["hint", "ReactNode", "Optional description for the input."],
      ["value", "string", "Current text for a controlled field."],
      ["defaultValue", "string", "Initial text for an uncontrolled field."],
      [
        "…props",
        "input props",
        "Native input events and ref. The type stays text.",
      ],
    ],
    tip: "Keep partial decimals as text. Validate precision and limits before you accept the value.",
    keywords: "token balance currency quantity number numeric decimal field",
  },
  {
    Example: SegmentedControlExample,
    name: "SegmentedControl",
    group: "Inputs",
    description: "Choose one option from a small set of related values.",
    code: 'import { useState } from "react"\nimport { SegmentedControl } from "hush-ui"\n\nexport default function Example() {\n  const [range, setRange] = useState("1W")\n  return (\n    <SegmentedControl label="Time range" value={range} onChange={setRange}\n      options={["1D", "1W", "1M", "1Y"].map(value => ({\n        value, label: value\n      }))} />\n  )\n}',
    props: [
      ["label", "string", "Required. Accessible name for the group."],
      [
        "options",
        "{ value: string, label: string, disabled?: boolean }[]",
        "Required. Provide a unique value for each option.",
      ],
      ["value", "string", "Required. Selected option value."],
      [
        "onChange",
        "(value: string) => void",
        "Required. Receives the new value.",
      ],
      ["disabled", "boolean", "Disables every option."],
      ["name", "string", "Form field name. Defaults to a unique ID."],
    ],
    tip: "Use the arrow keys to change the selection after the group receives focus.",
    keywords: "radio group toggle choice switch range",
  },
  {
    Example: CardExample,
    name: "Card",
    group: "Display",
    description: "Group related content in a single surface.",
    code: 'import { Card, Badge } from "hush-ui"\n\nexport default function Example() {\n  return (\n    <Card style={{ width: "min(100%, 320px)" }}>\n      <div style={{ display: "flex", alignItems: "center", gap: 12,\n        justifyContent: "space-between", flexWrap: "wrap" }}>\n        <span>Balance</span>\n        <Badge tone="success">Available</Badge>\n      </div>\n      <div style={{ fontSize: 26, marginTop: 16 }}>1.25 ETH</div>\n    </Card>\n  )\n}',
    props: [
      ["children", "ReactNode", "Content inside the surface."],
      ["…props", "div props", "Native attributes, classes and styles."],
    ],
    tip: "Use a heading inside the card when it starts a new section.",
    keywords: "panel surface container balance",
  },
  {
    Example: BadgeExample,
    name: "Badge",
    group: "Display",
    description: "Pair a short status label with a color.",
    code: 'import { Badge } from "hush-ui"\n\nexport default function Example() {\n  return (\n    <div style={{ display: "flex", gap: 8, flexWrap: "wrap",\n      justifyContent: "center" }}>\n      <Badge>Draft</Badge>\n      <Badge tone="warning">Pending</Badge>\n      <Badge tone="success">Confirmed</Badge>\n      <Badge tone="error">Failed</Badge>\n    </div>\n  )\n}',
    props: [
      [
        "tone",
        '"neutral" | "success" | "warning" | "error"',
        "Defaults to neutral.",
      ],
      ["children", "ReactNode", "Status label."],
      ["…props", "span props", "Native attributes, classes and styles."],
    ],
    tip: "Use text that conveys the status without color.",
    keywords: "status chip pill tag success warning error",
  },
  {
    Example: SkeletonExample,
    name: "Skeleton",
    group: "Display",
    description: "Reserve space for content while the first result loads.",
    code: 'import { Skeleton } from "hush-ui"\n\nexport default function Example() {\n  return (\n    <div role="status" aria-label="Loading balance"\n      style={{ width: "min(100%, 280px)", display: "grid", gap: 12 }}>\n      <Skeleton style={{ width: "38%", height: 14 }} />\n      <Skeleton style={{ width: "72%", height: 28 }} />\n      <Skeleton style={{ height: 14 }} />\n    </div>\n  )\n}',
    props: [
      [
        "style",
        "CSSProperties",
        "Set width and height to match the final content.",
      ],
      [
        "…props",
        "div props",
        "The placeholder stays hidden from assistive technology.",
      ],
    ],
    tip: "Announce progress once on a parent element. Keep existing data visible during a refresh.",
    keywords: "loading shimmer placeholder pulse",
  },
  {
    Example: formatUnitsExample,
    name: "formatUnits",
    group: "Utilities",
    description: "Convert integer base units to an exact decimal string.",
    code: 'import { useState } from "react"\nimport { formatUnits } from "hush-ui/format"\n\nexport default function Example() {\n  const [decimals, setDecimals] = useState(6)\n  return (\n    <label style={{ display: "grid", gap: 12, textAlign: "center" }}>\n      1250000 base units · {decimals} decimals\n      <input type="range" min="0" max="9" value={decimals}\n        onChange={event => setDecimals(event.target.valueAsNumber)} />\n      <output style={{ fontSize: 26 }}>{formatUnits(1250000n, decimals)}</output>\n    </label>\n  )\n}',
    props: [
      [
        "value",
        "bigint | null | undefined",
        "Integer base units. Missing values return an em dash.",
      ],
      ["decimals", "number", "Integer from 0 through 255."],
      [
        "returns",
        "string",
        "Exact decimal text without redundant fractional zeros.",
      ],
    ],
    tip: "Pass the asset precision from a trusted source. Keep the amount as a bigint.",
    keywords: "number amount precision bigint decimals token",
  },
  {
    Example: shortenAddressExample,
    name: "shortenAddress",
    group: "Utilities",
    description: "Keep both ends of a long identifier visible.",
    code: 'import { useState } from "react"\nimport { shortenAddress } from "hush-ui/format"\n\nexport default function Example() {\n  const [head, setHead] = useState(6)\n  const address = "0x1234567890abcdef1234567890abcdef12345678"\n  return (\n    <label style={{ display: "grid", gap: 12, textAlign: "center" }}>\n      Prefix length · {head}\n      <input type="range" min="2" max="10" value={head}\n        onChange={event => setHead(event.target.valueAsNumber)} />\n      <output style={{ fontFamily: "monospace", fontSize: 18 }}>\n        {shortenAddress(address, head)}\n      </output>\n    </label>\n  )\n}',
    props: [
      ["address", "string", "Full address or identifier."],
      ["head", "number", "Positive integer. Defaults to 6."],
      ["tail", "number", "Positive integer. Defaults to 4."],
      ["returns", "string", "Uses a middle ellipsis only if it saves space."],
    ],
    tip: "Use the original address for copy actions and identity checks.",
    keywords: "wallet hash ellipsis truncate identifier",
  },
];
