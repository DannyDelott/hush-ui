import AssetButtonExample from "./AssetExample.jsx";
import assetSource from "./AssetExample.jsx?raw";
import "./asset-picker.css";
import pickerCss from "./asset-picker.css?raw";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import React, { useState } from "react";
import {
  Theme,
  Button,
  IconButton,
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
        border: "1px solid var(--sh-edge)",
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
        asset={
          <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <img alt="" src={eth} width={28} height={28} />
            ETH
          </span>
        }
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
const buttonType = [
  "type",
  '"button" | "submit" | "reset"',
  '"button"',
  "Controls what happens when the user activates the button in a form.",
];
const buttonProps = [
  [
    "variant",
    '"primary" | "secondary" | "ghost"',
    '"primary"',
    "Sets the visual emphasis of the action.",
  ],
  [
    "size",
    '"sm" | "md" | "lg" | "xl"',
    '"lg"',
    "Sets the control size. Small controls expand on touch screens.",
  ],
  buttonType,
];
export const entries = [
  {
    Example: ThemeExample,
    name: "Theme",
    group: "Foundations",
    description: "Set light or dark colors for a section of the page.",
    code: 'import { useState } from "react"\nimport { Theme, Button } from "hush-ui"\nimport "hush-ui/style.css"\n\nexport default function Example() {\n  const [light, setLight] = useState(false)\n  return (\n    <Theme mode={light ? "light" : "dark"}\n      style={{ padding: 24, borderRadius: 24, border: "1px solid var(--sh-edge)" }}>\n      <Button onClick={() => setLight(!light)}>\n        Use {light ? "dark" : "light"} theme\n      </Button>\n    </Theme>\n  )\n}',
    element: "div",
    props: [
      [
        "mode",
        '"light" | "dark"',
        '"dark"',
        "Sets the palette for this section and its controls.",
      ],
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
    element: "button",
    props: buttonProps,
    tip: 'Set type="submit" explicitly when the button submits a form.',
    keywords: "primary secondary ghost submit disabled",
  },
  {
    Example: IconButtonExample,
    name: "IconButton",
    group: "Actions",
    description: "Use a single icon for a familiar action.",
    code: 'import { useState } from "react"\nimport { IconButton } from "hush-ui"\n\nexport default function Example() {\n  const [pinned, setPinned] = useState(false)\n  return (\n    <IconButton aria-label="Favorite" aria-pressed={pinned}\n      variant={pinned ? "primary" : "secondary"}\n      onClick={() => setPinned(!pinned)}>\n      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24"\n        stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"\n        fill={pinned ? "currentColor" : "none"}>\n        <path d="M12 2 15 9 22 9 16.5 14 18 21 12 17 6 21 7.5 14 2 9 9 9Z" />\n      </svg>\n    </IconButton>\n  )\n}',
    element: "button",
    props: [
      [
        "aria-label",
        "string",
        "Required",
        "Gives the icon an accessible name.",
      ],
      ...buttonProps,
    ],
    tip: "Keep the name stable for a toggle. Use aria-pressed to announce the state.",
    keywords: "icon action favorite star toggle",
  },
  {
    Example: AssetButtonExample,
    name: "AssetButton",
    group: "Actions",
    description:
      "Show the selected asset. Activate the button to try a searchable picker.",
    code: assetSource.replace("../src/index.tsx", "hush-ui"),
    pickerCss,
    element: "button",
    props: [
      [
        "icon",
        "ReactNode",
        "—",
        "Displays artwork before the symbol and applies the selected style. Omit it for the empty state.",
      ],
      buttonType,
    ],
    tip: "Pass the full symbol as children. Your application opens the picker and supplies the assets. This example uses cryptocurrency-icons for artwork.",
    keywords: "token picker select trigger currency symbol",
  },
  {
    Example: InputExample,
    name: "Input",
    group: "Inputs",
    description: "Collect text with a standard HTML input.",
    code: 'import { Input } from "hush-ui"\n\nexport default function Example() {\n  return (\n    <label style={{ display: "grid", gap: 8, width: "min(100%, 320px)" }}>\n      Account name\n      <Input placeholder="Main account" autoComplete="off" />\n    </label>\n  )\n}',
    element: "input",
    props: [],
    tip: "Keep the label visible. Set aria-invalid to true to show the error border.",
    keywords: "text field search form invalid",
  },
  {
    Example: AmountInputExample,
    name: "AmountInput",
    group: "Inputs",
    description: "Pair a decimal text field with an asset and optional hint.",
    code: 'import eth from "cryptocurrency-icons/svg/color/eth.svg"\nimport { useState } from "react"\nimport { AmountInput, formatUnits } from "hush-ui"\n\nexport default function Example() {\n  const [amount, setAmount] = useState("1.25")\n  return (\n    <div style={{ width: "min(100%, 380px)" }}>\n      <AmountInput label="Amount" asset={<span style={{display:"flex",alignItems:"center",gap:8}}><img alt="" src={eth} width={28} height={28}/>ETH</span>}\n        value={amount} onChange={event => setAmount(event.target.value)}\n        hint={formatUnits(3500000000000000000n, 18) + " ETH available"} />\n    </div>\n  )\n}',
    element: "input",
    props: [
      ["label", "string", "Required", "The visible label for the amount."],
      [
        "asset",
        "ReactNode",
        "Required",
        "The symbol or selector beside the amount.",
      ],
      [
        "hint",
        "ReactNode",
        "—",
        "Describes the amount below the field and to assistive technology.",
      ],
      [
        "value",
        "string",
        "—",
        "Controls the decimal text. Preserve partial values while the user types.",
      ],
      [
        "defaultValue",
        "string",
        "—",
        "Sets the initial text for an uncontrolled field.",
      ],
      ["placeholder", "string", '"0"', "Appears when the field is empty."],
    ],
    tip: "The field uses a text input with a decimal keyboard. The example uses cryptocurrency-icons for artwork. Keep partial decimals as text. Validate precision and limits before you accept the value.",
    keywords: "token balance currency quantity number numeric decimal field",
  },
  {
    Example: SegmentedControlExample,
    name: "SegmentedControl",
    group: "Inputs",
    description: "Choose one option from a small set of related values.",
    code: 'import { useState } from "react"\nimport { SegmentedControl } from "hush-ui"\n\nexport default function Example() {\n  const [range, setRange] = useState("1W")\n  return (\n    <SegmentedControl label="Time range" value={range} onChange={setRange}\n      options={["1D", "1W", "1M", "1Y"].map(value => ({\n        value, label: value\n      }))} />\n  )\n}',
    element: "div",
    props: [
      [
        "label",
        "string",
        "Required",
        "Gives the radio group an accessible name.",
      ],
      [
        "options",
        "readonly { value: string; label: string; disabled?: boolean }[]",
        "Required",
        "Provide a unique value for each option.",
      ],
      ["value", "string", "Required", "Selects the option with this value."],
      [
        "onChange",
        "(value: string) => void",
        "Required",
        "Receives the selected value.",
      ],
      ["disabled", "boolean", "false", "Disables all options."],
      [
        "name",
        "string",
        "Generated ID",
        "Groups the radio inputs and sets the field name.",
      ],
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
    element: "div",
    props: [],
    tip: "Use a heading inside the card when it starts a new section.",
    keywords: "panel surface container balance",
  },
  {
    Example: BadgeExample,
    name: "Badge",
    group: "Display",
    description: "Pair a short status label with a color.",
    code: 'import { Badge } from "hush-ui"\n\nexport default function Example() {\n  return (\n    <div style={{ display: "flex", gap: 8, flexWrap: "wrap",\n      justifyContent: "center" }}>\n      <Badge>Draft</Badge>\n      <Badge tone="warning">Pending</Badge>\n      <Badge tone="success">Confirmed</Badge>\n      <Badge tone="error">Failed</Badge>\n    </div>\n  )\n}',
    element: "span",
    props: [
      [
        "tone",
        '"neutral" | "success" | "warning" | "error"',
        '"neutral"',
        "Sets the color of the status label.",
      ],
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
    element: "div",
    props: [],
    tip: "The placeholder stays hidden from assistive technology. Announce progress once on a parent element. Keep existing data visible during a refresh.",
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
