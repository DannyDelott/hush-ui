const textProps = [
  ["value", "string", "Required", "Current text, including an empty string."],
  [
    "onValueChange",
    "(value: string) => void",
    "Required",
    "Receives the next text after an edit.",
  ],
];
const choiceProps = [
  ["children", "ReactNode", "Required", "Label beside the control."],
];
export const formEntries = [
  {
    name: "Field",
    group: "Inputs",
    element: "input",
    description:
      "Pair a text input with a label, instructions and an error message.",
    props: [
      ["label", "ReactNode", "Required", "Visible label for the input."],
      [
        "variant",
        '"default" | "code"',
        '"default"',
        "Use code for a monospaced value, such as an address.",
      ],
      ["hint", "ReactNode", "—", "Instructions below the input."],
      [
        "error",
        "ReactNode",
        "—",
        "Marks the input invalid and announces the message.",
      ],
      ["leading", "ReactNode", "—", "Content before the input."],
      ["trailing", "ReactNode", "—", "Content after the input."],
    ],
    tip: "Use hint for a rule and error for the action that corrects a mistake.",
    keywords: "text input prefix suffix help validation accessory",
  },
  {
    name: "SearchInput",
    group: "Inputs",
    element: "input",
    description:
      "Enter a query or clear it with a button that returns focus to the input.",
    props: [
      ...textProps,
      [
        "variant",
        '"default" | "field" | "picker"',
        '"default"',
        "Use field for a larger search icon or picker for a dialog without a clear button.",
      ],
      [
        "clearLabel",
        "string",
        '"Clear search"',
        "Accessible name for the clear button.",
      ],
    ],
    tip: "Provide an accessible name with aria-label or an external label.",
    keywords: "query filter results searchbox clear",
  },
  {
    name: "Select",
    group: "Inputs",
    element: "select",
    description: "Choose one option from a native menu.",
    props: [],
    tip: "Give each option a stable value. Use a label to name the menu.",
    keywords: "dropdown native picker options",
  },
  {
    name: "NumericInput",
    group: "Inputs",
    element: "input",
    description:
      "Enter an unsigned decimal as text without loss of precision or trailing zeros.",
    props: [
      ...textProps,
      [
        "variant",
        '"default" | "price" | "percent" | "bound"',
        '"default"',
        "Use price for a quoted value, percent for a percentage or bound for a range limit.",
      ],
      [
        "leading",
        "ReactNode",
        "—",
        "Show a prefix before the number or a label above a range limit.",
      ],
      [
        "trailing",
        "ReactNode",
        "—",
        "Show a unit after the number. The percent variant supplies %. Include the unit in the accessible name.",
      ],
      [
        "precision",
        "number",
        "Unlimited",
        "Maximum digits after the decimal point. Set zero for integers.",
      ],
    ],
    tip: "A comma becomes a decimal point. Validate incomplete values such as a single point before submit.",
    keywords: "number decimal precision integer digits",
  },
  {
    name: "Checkbox",
    group: "Inputs",
    element: "input",
    description: "Let users select independent options in a form.",
    props: [
      ...choiceProps,
      [
        "align",
        '"top" | "center"',
        '"top"',
        "Align the checkbox with the top or vertical center of its label.",
      ],
    ],
    tip: "Use a fieldset and legend to group related choices.",
    keywords: "check mark choice multiple consent",
  },
  {
    name: "Switch",
    group: "Inputs",
    element: "input",
    description: "Turn a setting on or off with immediate effect.",
    props: choiceProps,
    tip: "Keep the label stable when the state changes.",
    keywords: "toggle preference theme boolean",
  },
  {
    name: "ThemeSwitch",
    group: "Inputs",
    element: "button",
    description: "Switch between light and dark themes with a single button.",
    props: [
      [
        "size",
        '"sm" | "md"',
        '"md"',
        "Use sm for compact menu rows and md for the header.",
      ],
      [
        "mode",
        '"light" | "dark"',
        "Required",
        "Current theme. The selected icon marks this mode.",
      ],
      [
        "onModeChange",
        '(mode: "light" | "dark") => void',
        "Required",
        "Receives the next mode when the user activates the button.",
      ],
    ],
    tip: "Pass the same mode to Theme and ThemeSwitch. The switch is on in dark mode. Its title names the next mode.",
    keywords: "appearance color scheme light dark toggle sun moon",
  },
  {
    name: "Chip",
    group: "Inputs",
    element: "button",
    description: "Choose a network, apply a preset or select a fee tier.",
    props: [
      [
        "variant",
        '"default" | "compact"',
        '"default"',
        "Compact uses a small rounded trigger with an expanded touch target. It overrides size.",
      ],
      [
        "size",
        '"sm" | "md" | "lg"',
        '"sm"',
        "Small fits filters. Medium scales with the theme. Large keeps a 44 px minimum height.",
      ],
      [
        "pressed",
        "boolean",
        "—",
        "Show selection for a toggle. Omit this prop for an action.",
      ],
      [
        "onPressedChange",
        "(pressed: boolean) => void",
        "—",
        "Receives the next state when pressed is set.",
      ],
    ],
    parts: [
      {
        name: "Chip.Label",
        element: "span",
        description: "A noninteractive label for metadata or status.",
        props: [
          [
            "tone",
            '"neutral" | "success" | "error"',
            '"neutral"',
            "Set a status color. Include the status in the text.",
          ],
        ],
      },
    ],
    tip: "Use onClick for an action. Use Chip.Label for static metadata.",
    keywords: "toggle tag filter pill pressed badge status",
  },
];
