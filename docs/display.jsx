const size = [
  "size",
  '"xs" | "sm" | "md" | "lg" | "xl"',
  '"md"',
  "Sets the icon size.",
];
const assetType = "{ symbol: string; src?: string }";
const assetProps = [
  ["symbol", "string", "Required", "Full asset ticker."],
  [
    "src",
    "string",
    "—",
    "Image URL. If absent or unavailable, the icon uses up to two letters from the symbol.",
  ],
  size,
  [
    "network",
    assetType,
    "—",
    "Places a small network icon over the asset icon.",
  ],
];
export const displayEntries = [
  {
    name: "AssetIcon",
    group: "Display",
    element: "span",
    description:
      "Identify an asset with a round icon and an optional network badge.",
    props: assetProps,
    tip: "Use AssetLabel when readers need the full ticker beside the icon.",
    keywords: "currency token logo symbol network image fallback",
  },
  {
    name: "IconStack",
    group: "Display",
    element: "span",
    description:
      "Overlap round icons in a table row, a compact header or a larger feature.",
    props: [
      [
        "children",
        "ReactNode",
        "Required",
        "Supply individual images, SVG icons or AssetIcon elements in front-to-back order.",
      ],
      [
        "variant",
        '"row" | "header" | "feature" | "inline"',
        '"row"',
        "Row uses 28 px circles. Header and feature scale with the theme. Inline keeps each icon’s own size.",
      ],
    ],
    tip: "Use empty image alt text when a visible label names the same assets. Otherwise, name each icon.",
    keywords: "stack icons group overlap pair market asset tokens image",
  },
  {
    name: "AssetPair",
    group: "Display",
    element: "span",
    description: "Show two related assets with overlapping icons.",
    props: [
      ["first", assetType, "Required", "First asset in the pair."],
      [
        "second",
        assetType,
        "Required",
        "Second asset. Its icon overlaps the first.",
      ],
      size,
    ],
    tip: "Keep the icon order consistent with the pair name.",
    keywords: "pair market pool assets token icons",
  },
  {
    name: "AssetLabel",
    group: "Display",
    element: "span",
    description: "Show the full ticker beside an asset icon.",
    props: [
      ...assetProps,
      ["className", "string", "—", "Set classes on the label."],
    ],
    tip: "Add visible network names if users must distinguish two assets with the same ticker.",
    keywords: "symbol currency ticker token logo network",
  },
  {
    name: "CopyButton",
    group: "Actions",
    element: "button",
    description: "Copy text to the clipboard and announce success or failure.",
    props: [
      ["value", "string", "Required", "Exact text to copy."],
      ["label", "string", '"Copy"', "Accessible name for the button."],
      ["onCopy", "() => void", "—", "Runs after the clipboard write succeeds."],
    ],
    tip: "Use HTTPS or localhost for clipboard access. Name the item in the button label.",
    keywords: "clipboard duplicate text copy icon",
  },
  {
    name: "Address",
    group: "Display",
    element: "span",
    description: "Shorten a long identifier and let users copy the full value.",
    props: [
      ["value", "string", "Required", "Complete address or identifier."],
      ["className", "string", "—", "Set classes on the address container."],
      [
        "head",
        "number",
        "6",
        "Positive integer for the number of characters to keep at the start.",
      ],
      [
        "tail",
        "number",
        "4",
        "Positive integer for the number of characters to keep at the end.",
      ],
      [
        "copyable",
        "boolean",
        "true",
        "Includes a button that copies the complete value.",
      ],
    ],
    tip: "Show the full address when users must verify each character.",
    keywords: "identifier hash shorten truncate account copy",
  },
  {
    name: "FormattedNumber",
    group: "Data display",
    element: "span",
    description:
      "Display exact base units with optional text before or after the number.",
    props: [
      [
        "value",
        "bigint | null | undefined",
        "Required",
        "Base units. A missing value displays an em dash.",
      ],
      [
        "decimals",
        "number",
        "0",
        "Number of decimal places in the base unit scale, from 0 to 255.",
      ],
      ["prefix", "string", "—", "Text before a known value."],
      ["suffix", "string", "—", "Text after a known value."],
      [
        "loading",
        "boolean",
        "false",
        "Shows a placeholder only if the value is missing. Known values stay visible during refresh.",
      ],
    ],
    tip: "Pass a bigint to preserve every digit. Include spaces in the prefix or suffix where needed.",
    keywords: "amount currency units bigint exact decimals balance skeleton",
  },
  {
    name: "TimeAgo",
    group: "Data display",
    element: "time",
    description: "Show how long ago an event occurred or how soon it starts.",
    props: [
      [
        "date",
        "Date | number",
        "Required",
        "Date or Unix timestamp in milliseconds.",
      ],
      ["locale", "string", '"en"', "Language tag for the relative time."],
      [
        "format",
        '"long" | "narrow"',
        '"long"',
        "Use narrow to abbreviate the time unit.",
      ],
    ],
    tip: "Pass a stable timestamp. The component updates the relative time once per second.",
    keywords: "relative date elapsed timestamp past future locale",
  },
  {
    name: "Countdown",
    group: "Data display",
    element: "time",
    description: "Count down to a deadline in minutes and seconds.",
    props: [
      [
        "until",
        "Date | number",
        "Required",
        "Deadline as a Date or Unix timestamp in milliseconds.",
      ],
      [
        "format",
        '"clock" | "seconds"',
        '"clock"',
        "Show minutes and seconds or the total number of seconds.",
      ],
      [
        "expired",
        "ReactNode",
        '"Expired"',
        "Content to show at and after the deadline.",
      ],
    ],
    tip: "Store the deadline once. A new deadline on each render can restart the timer.",
    keywords: "timer expiry deadline duration seconds minutes",
  },
  {
    name: "ListRow",
    group: "Display",
    element: "div",
    description:
      "Align a title and description with optional content on either side.",
    props: [
      ["children", "ReactNode", "Required", "Main content of the row."],
      ["className", "string", "—", "Set classes on the row."],
      ["description", "ReactNode", "—", "Secondary text below the title."],
      ["leading", "ReactNode", "—", "Icon or content before the title."],
      [
        "trailing",
        "ReactNode",
        "—",
        "Value, status or action at the end of the row.",
      ],
    ],
    tip: "Wrap each row in a list item when the rows form a list.",
    keywords: "item list layout metadata label action",
  },
  {
    name: "PageHeader",
    group: "Display",
    element: "header",
    description:
      "Introduce a page with a title, a short description and optional actions.",
    props: [
      ["title", "string", "Required", "Page title in a level one heading."],
      ["description", "ReactNode", "—", "Context below the title."],
      [
        "actions",
        "ReactNode",
        "—",
        "Controls next to the title or below it on narrow screens.",
      ],
    ],
    tip: "Use one page title. Keep the most important action easy to find.",
    keywords: "page title heading layout action toolbar",
  },
];
