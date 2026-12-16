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
const examples = import.meta.glob("./examples/**/*.jsx", {
  eager: true,
  import: "default",
});
const sources = import.meta.glob("./examples/**/*.jsx", {
  eager: true,
  query: "?raw",
  import: "default",
});

export const entries = [
  {
    name: "Theme",
    group: "Foundations",
    description: "Set light or dark colors for a section of the page.",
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
    name: "Button",
    group: "Actions",
    description: "Give the main action more emphasis than secondary actions.",
    element: "button",
    props: buttonProps,
    tip: 'Set type="submit" explicitly when the button submits a form.',
    keywords: "primary secondary ghost submit disabled",
  },
  {
    name: "IconButton",
    group: "Actions",
    description: "Use a single icon for a familiar action.",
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
    name: "AssetButton",
    group: "Actions",
    description:
      "Show the selected asset. Activate the button to try a searchable picker.",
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
    name: "Input",
    group: "Inputs",
    description: "Collect text with a standard HTML input.",
    element: "input",
    props: [],
    tip: "Keep the label visible. Set aria-invalid to true to show the error border.",
    keywords: "text field search form invalid",
  },
  {
    name: "AmountInput",
    group: "Inputs",
    description: "Pair a decimal text field with an asset and optional hint.",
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
      [
        "id",
        "string",
        "Generated ID",
        "Connects the input to its visible label.",
      ],
      ["placeholder", "string", '"0"', "Appears when the field is empty."],
    ],
    tip: "The field uses a text input with a decimal keyboard. The example uses cryptocurrency-icons for artwork. Keep partial decimals as text. Validate precision and limits before you accept the value.",
    keywords: "token balance currency quantity number numeric decimal field",
  },
  {
    name: "SegmentedControl",
    group: "Inputs",
    description: "Choose one option from a small set of related values.",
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
    name: "Card",
    group: "Display",
    description: "Group related content in a single surface.",
    element: "div",
    props: [],
    tip: "Use a heading inside the card when it starts a new section.",
    keywords: "panel surface container balance",
  },
  {
    name: "Badge",
    group: "Display",
    description: "Pair a short status label with a color.",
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
    name: "Skeleton",
    group: "Display",
    description: "Reserve space for content while the first result loads.",
    element: "div",
    props: [],
    tip: "The placeholder stays hidden from assistive technology. Announce progress once on a parent element. Keep existing data visible during a refresh.",
    keywords: "loading shimmer placeholder pulse",
  },
  {
    name: "formatUnits",
    group: "Utilities",
    description: "Convert integer base units to an exact decimal string.",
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
    name: "shortenAddress",
    group: "Utilities",
    description: "Keep both ends of a long identifier visible.",
    props: [
      ["address", "string", "Full address or identifier."],
      ["head", "number", "Positive integer. Defaults to 6."],
      ["tail", "number", "Positive integer. Defaults to 4."],
      ["returns", "string", "Uses a middle ellipsis only if it saves space."],
    ],
    tip: "Use the original address for copy actions and identity checks.",
    keywords: "wallet hash ellipsis truncate identifier",
  },
].map((entry) => {
  function sample(file) {
    return {
      Example: examples[file],
      code: sources[file].replace(
        /(?:\.\.\/)+src\/index\.tsx/g,
        entry.group === "Utilities" ? "hush-ui/format" : "hush-ui",
      ),
    };
  }
  const variations = Object.keys(examples)
    .filter((file) => file.startsWith("./examples/" + entry.name + "/"))
    .sort()
    .map((file) => {
      const slug = file
        .split("/")
        .pop()
        .replace(/^\d+-/, "")
        .replace(/\.jsx$/, "");
      return {
        id: slug.toLowerCase(),
        title: slug.replaceAll("-", " "),
        ...sample(file),
      };
    });
  return {
    ...entry,
    ...sample("./examples/" + entry.name + ".jsx"),
    variations,
  };
});
