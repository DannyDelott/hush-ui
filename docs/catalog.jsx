import pickerSource from "./TokenPicker.jsx?raw";
import { statsEntries } from "./stats.jsx";
import { cardEntries } from "./card.jsx";
import { displayEntries } from "./display.jsx";
import { typographyEntries } from "./typography.jsx";
import { tableEntries } from "./table.jsx";
import { overlayEntries } from "./overlays.jsx";
import { formEntries } from "./forms.jsx";
import { navigationEntries } from "./navigation.jsx";
import { feedbackEntries } from "./feedback.jsx";
const buttonType = [
  "type",
  '"button" | "submit" | "reset"',
  '"button"',
  "Controls what happens when the user activates the button in a form.",
];
const buttonVariant = [
  "variant",
  '"primary" | "secondary" | "ghost" | "accent" | "danger" | "inline" | "help"',
  '"primary"',
  "Choose inline for a rate or help for a value with more detail. Use sm for compact text.",
];
const buttonSize = [
  "size",
  '"sm" | "md" | "lg" | "xl"',
  '"lg"',
  "Sets the control size. Small controls expand on touch screens.",
];
const buttonFullWidth = [
  "fullWidth",
  "boolean",
  "false",
  "Fill the available width. Set the maximum width on the parent.",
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
    props: [buttonVariant, buttonSize, buttonFullWidth, buttonType],
    parts: [
      {
        name: "Button.Link",
        element: "a",
        description:
          "Use a link for navigation. Supply a destination with href.",
        props: [
          buttonVariant,
          buttonSize,
          buttonFullWidth,
          ["href", "string", "Required", "The destination for this link."],
        ],
      },
    ],
    tip: 'Use size="xl" and fullWidth for the main action in a form. Set type="submit" to submit it.',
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
      [
        "variant",
        '"primary" | "secondary" | "ghost" | "accent" | "danger" | "reverse" | "settings" | "clear" | "info"',
        '"primary"',
        "Use reverse between paired fields, settings for a toolbar, clear inside a field, or info for help. These variants set their own size.",
      ],
      buttonSize,
      buttonType,
    ],
    tip: "Keep the name stable for a toggle. Use aria-pressed to announce the state.",
    keywords: "icon action reverse direction zoom chart toggle",
  },
  {
    name: "AssetButton",
    group: "Actions",
    description:
      "Choose an asset directly or open a picker to search a longer list.",
    element: "button",
    props: [
      [
        "icon",
        "ReactNode",
        "—",
        "Displays artwork before the symbol and applies the selected style.",
      ],
      [
        "empty",
        "boolean",
        "false",
        "Center the prompt and arrow until the user selects an asset.",
      ],
      [
        "showChevron",
        "boolean",
        "true",
        "Show the arrow when this button opens a picker. Hide it for direct actions.",
      ],
      buttonType,
    ],
    tip: "Pass the full symbol as children. Use aria-pressed for a direct choice and aria-haspopup for a dialog.",
    keywords: "token picker select trigger currency symbol",
  },
  {
    name: "Input",
    group: "Inputs",
    description: "Collect text with a standard HTML input.",
    element: "input",
    props: [
      [
        "variant",
        '"default" | "compact" | "code"',
        '"default"',
        "Use compact beside a filter label or code for a monospaced value.",
      ],
    ],
    tip: "Keep the label visible. Set aria-invalid to true to show the error border.",
    keywords: "text field search form invalid",
  },
  {
    name: "AmountInput",
    group: "Inputs",
    description:
      "Enter amounts with an asset selector, a fixed asset, a centered ticker or a right-aligned total.",
    element: "input",
    props: [
      [
        "variant",
        '"default" | "output" | "fixed" | "centered" | "total"',
        '"default"',
        "Choose the layout. An output stays editable unless you set readOnly.",
      ],
      [
        "label",
        "string",
        "Required",
        "Names the field. The fixed layout shows the asset as its visible label.",
      ],
      ["icon", "ReactNode", "—", "Artwork beside a fixed asset or a total."],
      [
        "balance",
        "ReactNode",
        "—",
        "Balance or maximum action below the amount or above a fixed field.",
      ],
      [
        "balanceHint",
        "ReactNode",
        "—",
        "Additional text below the balance in the default and output layouts.",
      ],
      [
        "precision",
        "number",
        "—",
        "Restrict entry to a decimal with this many fractional digits. Zero permits integers only.",
      ],
      [
        "groupDigits",
        "boolean",
        "false",
        "Show comma separators between thousands while the field has no focus. The form submits the ungrouped text.",
      ],
      [
        "presets",
        "ReactNode",
        "—",
        "Percentage actions for a centered amount or total.",
      ],
      [
        "active",
        "boolean",
        "true",
        "Reveal the presets. Hidden actions cannot receive focus.",
      ],
      [
        "tone",
        '"default" | "success" | "error"',
        '"default"',
        "Set the value color for a centered amount or total.",
      ],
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
      [
        "placeholder",
        "string",
        '"0" or "0.00"',
        "Centered amounts and totals use two decimal places.",
      ],
    ],
    parts: [
      {
        name: "AmountPair",
        element: "div",
        description: "Join two fields with a divider or a reverse action.",
        props: [
          [
            "join",
            '"reverse" | "plus"',
            "Required",
            "Choose a reverse button or a plus sign.",
          ],
          ["children", "ReactNode", "Required", "The two amount fields."],
          [
            "onReverse",
            "() => void",
            "For reverse",
            "Swap the two values in your own state.",
          ],
          [
            "reverseLabel",
            "string",
            '"Reverse amounts"',
            "Accessible name of the reverse button.",
          ],
        ],
      },
      {
        name: "AmountBalance",
        element: "span or button",
        description: "Show the balance as text or let the user apply it.",
        props: [
          ["icon", "ReactNode", "—", "Optional icon before the balance."],
          ["tooltip", "ReactNode", "—", "More information on hover or focus."],
          ["children", "ReactNode", "Required", "The balance to display."],
          [
            "onClick",
            "MouseEventHandler",
            "—",
            "Provide a handler to make the balance a button.",
          ],
        ],
      },
      {
        name: "AmountPresets",
        element: "div",
        description: "Offer four equal percentage buttons.",
        props: [
          [
            "onSelect",
            "(percent: number) => void",
            "Required",
            "Receives 25, 50, 75 or 100.",
          ],
          ["disabled", "boolean", "false", "Disable all four buttons."],
        ],
      },
    ],
    tip: "The field uses a text input with a decimal keyboard. Keep partial decimals as text. Validate precision and limits before you accept the value.",
    keywords:
      "token balance currency quantity number numeric decimal field fixed centered total pair swap deposit trade",
  },
  {
    name: "RadioGroup",
    group: "Inputs",
    description:
      "Select one form value. Use Tabs when each option opens a separate panel.",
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
        "fullWidth",
        "boolean",
        "false",
        "Divide the available width equally among options.",
      ],
      [
        "variant",
        '"default" | "subtle"',
        '"default"',
        "Use subtle for a lighter selection indicator.",
      ],
      [
        "name",
        "string",
        "Generated ID",
        "Groups the radio inputs and sets the field name.",
      ],
    ],
    tip: "Use the arrow keys to change the selection after the group receives focus.",
    keywords: "radio group toggle choice switch range segmented control",
  },
  ...cardEntries,
  {
    name: "Skeleton",
    group: "Display",
    description: "Reserve space for content while the first result loads.",
    element: "div",
    props: [
      [
        "shape",
        '"pill" | "circle" | "line" | "value"',
        '"pill"',
        "Use circle for an icon, line for text or value for a balance. Set the width to match the content.",
      ],
    ],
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
  ...typographyEntries,
  ...displayEntries,
  ...statsEntries,
  {
    name: "ValueChange",
    group: "Data display",
    element: "span",
    description:
      "Highlight increases and decreases without delaying the new value.",
    props: [
      [
        "value",
        "number | bigint | null | undefined",
        "Required",
        "The number to compare. Missing values show an em dash and reset the comparison.",
      ],
      [
        "children",
        "ReactNode",
        "String(value)",
        "Display a formatted version of the value.",
      ],
    ],
    keywords:
      "price update change flash movement highlight animation increase decrease",
    tip: "Set a React key when the identity of the item changes. Include a sign or a label when the direction matters.",
  },
  ...tableEntries,
  ...overlayEntries,
  ...formEntries,
  ...navigationEntries,
  ...feedbackEntries,
].map((entry) => {
  function sample(file) {
    let code = sources[file];
    if (code.includes("TokenPicker.jsx")) {
      const [imports, picker] = pickerSource.split("const pickerAssets");
      code = code.replace(
        /import { TokenPicker } from "(?:\.\.\/)+TokenPicker\.jsx";/,
        imports.replace('import React from "react";', "").trim(),
      );
      code +=
        "\nconst pickerAssets" +
        picker.replace("export function TokenPicker", "function TokenPicker");
    }
    return {
      Example: examples[file],
      code: code.replace(
        /(?:\.\.\/)+src\/(index\.tsx|format\.ts)/g,
        (_, module) => (module === "format.ts" ? "hush-ui/format" : "hush-ui"),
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
