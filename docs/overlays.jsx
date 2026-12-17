const trigger = [
  "trigger",
  "ReactNode",
  "Required",
  "The content of the button that opens the panel. Use text or a labelled icon.",
];
export const overlayEntries = [
  {
    name: "Dialog",
    group: "Overlays",
    element: "dialog",
    description:
      "Ask for a decision in a centered dialog. On small screens, you can use a sheet or the full screen.",
    props: [
      ["open", "boolean", "Required", "Set this to true to show the dialog."],
      [
        "onOpenChange",
        "(open: boolean) => void",
        "Required",
        "Receives false when the user closes the dialog.",
      ],
      [
        "title",
        "string",
        "Required",
        "Sets the visible heading and accessible name.",
      ],
      [
        "divided",
        "boolean",
        "false",
        "Add a header divider and let the body use the full width.",
      ],
      [
        "transitionKey",
        "string",
        "—",
        "Set a key for each step to animate height changes and shift the content into place.",
      ],
      [
        "variant",
        '"modal" | "sheet" | "fullscreen"',
        '"modal"',
        "Below 800px, sheet opens at the bottom and fullscreen fills the viewport. At 800px and above, all variants open in the center.",
      ],
      [
        "children",
        "ReactNode",
        "Required",
        "The content below the title and close button.",
      ],
    ],
    parts: [
      {
        name: "Dialog.Body",
        element: "div",
        description:
          "Groups the content below the built-in title and close button.",
        props: [],
      },
      {
        name: "Dialog.Footer",
        element: "div",
        description:
          "Aligns actions at the end of the dialog and wraps them on small screens.",
        props: [],
      },
    ],
    tip: "Use a button to open the dialog. The browser returns focus to that button when the dialog closes.",
    keywords: "modal bottom sheet drawer fullscreen confirmation escape",
  },
  {
    name: "Tooltip",
    group: "Overlays",
    description:
      "Show a short explanation when someone hovers, focuses or taps a control.",
    props: [
      ["label", "ReactNode", "Required", "The explanation inside the tooltip."],
      [
        "children",
        "ReactElement",
        "Required",
        "One focusable element that accepts events and aria-describedby.",
      ],
    ],
    tip: "Supply the trigger as a child. Give an icon button an accessible name. Use Popover for links or controls.",
    keywords: "help hint hover focus keyboard",
  },
  {
    name: "Popover",
    group: "Overlays",
    element: "button",
    description:
      "Open a small panel near its trigger without interrupting the page.",
    props: [
      [
        "trigger",
        'ReactNode | ((props: ComponentPropsWithRef<"button">) => ReactElement)',
        "Required",
        "Use text or a function that spreads all supplied props onto a button, including ref and popoverTarget.",
      ],
      [
        "size",
        '"md" | "lg"',
        '"md"',
        "Use lg for a wider panel with room for form controls.",
      ],
      ["className", "string", "—", "Set classes on the panel."],
      ["triggerClassName", "string", "—", "Set classes on the trigger button."],
      [
        "children",
        "ReactNode",
        "Required",
        "The content of the panel. It can include links and controls.",
      ],
    ],
    tip: "Press Escape or click outside the panel to close it. Use a function for a custom trigger so the page never nests buttons.",
    keywords: "floating panel details dropdown disclosure",
  },
  {
    name: "Dropdown",
    group: "Overlays",
    element: "button",
    description: "Let the user choose an action from a list.",
    props: [
      trigger,
      [
        "items",
        "readonly { label: string; onSelect: () => void; disabled?: boolean }[]",
        "Required",
        "Provide a unique label and a callback for each action. The menu skips disabled actions.",
      ],
    ],
    tip: "Use the arrow keys to move between actions. Press Enter to select an action or Escape to close the menu.",
    keywords: "dropdown actions list options keyboard",
  },
  {
    name: "Toast",
    group: "Overlays",
    element: "div",
    description:
      "Report a result without moving focus away from the current task.",
    props: [
      ["children", "ReactNode", "Required", "The message to display."],
      [
        "tone",
        '"neutral" | "progress" | "success" | "warning" | "error"',
        '"neutral"',
        "Selects a status icon. Errors use an alert. Other messages use a status.",
      ],
      [
        "action",
        "ReactNode",
        "—",
        "Primary action, such as Retry or View. Supply a button or link.",
      ],
      ["details", "ReactNode", "—", "Secondary action for more information."],
      [
        "duration",
        "number",
        "—",
        "Time in milliseconds before automatic dismissal. Requires onDismiss. Omit for a persistent message.",
      ],
      [
        "onDismiss",
        "() => void",
        "—",
        "Adds a dismiss button. Remove the toast in this callback.",
      ],
    ],
    parts: [
      {
        name: "Toast.Stack",
        element: "div",
        description:
          "Show the last message above the others. Users can expand the stack and dismiss individual messages.",
        props: [
          [
            "children",
            "ReactNode",
            "Required",
            "Direct Toast children in chronological order. Give each message a stable key.",
          ],
        ],
      },
    ],
    tip: "Keep progress and errors visible until the user dismisses them. Set duration to 5000 for a brief success message.",
    keywords:
      "notice notification status alert success warning error progress retry stack timer claim",
  },
];
