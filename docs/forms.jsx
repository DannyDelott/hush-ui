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
    tip: "Use onClick for an action. Use the sh-chip class on a span for a static label.",
    keywords: "toggle tag filter pill pressed badge status",
  },
];
