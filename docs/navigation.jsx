const disclosureProps = [
  [
    "summary",
    "ReactNode",
    "Required",
    "The label that opens or closes the content.",
  ],
  [
    "variant",
    '"default" | "details" | "inline" | "inset" | "receipt" | "question"',
    '"default"',
    "Choose a full row, an end action, a compact label, an inset panel, a receipt or a question.",
  ],
  ["meta", "ReactNode", "—", "Optional value or timestamp beside the summary."],
  ["children", "ReactNode", "—", "Content that appears when the row opens."],
];
export const navigationEntries = [
  {
    name: "Tabs",
    group: "Navigation",
    element: "div",
    description:
      "Switch between panels with default, underline or plain tabs. Each panel keeps its local state.",
    props: [
      ["label", "string", "Required", "Accessible name for the tab list."],
      [
        "variant",
        '"default" | "underline" | "plain"',
        '"default"',
        "Use underline for a compact panel header or plain for larger labels without a divider.",
      ],
      [
        "items",
        "{ value: string, label: string, content: ReactNode, disabled?: boolean }[]",
        "Required",
        "Give each tab a unique value. Keep at least one tab enabled.",
      ],
      [
        "value",
        "string",
        "Required",
        "Current tab value. If unavailable, the first enabled tab appears.",
      ],
      [
        "onChange",
        "(value: string) => void",
        "Required",
        "Receives the selected tab value.",
      ],
    ],
    tip: "Use the arrow keys to switch panels. Home and End select the first and last available tabs.",
    keywords:
      "tabs tablist tab panel switch keyboard underline plain activity history",
  },
  {
    name: "Disclosure",
    group: "Navigation",
    element: "details",
    description:
      "Expand a summary to reveal more detail with the native details element.",
    props: disclosureProps,
    tip: "Press Enter or Space to toggle the summary. The panel expands and fades. Reduced motion removes both effects.",
    keywords:
      "disclosure accordion collapse expandable summary details receipt advanced",
  },
  {
    name: "Accordion",
    group: "Navigation",
    element: "div",
    description:
      "Group related questions or review details. Open one section at a time or keep several open.",
    props: [
      ["multiple", "boolean", "false", "Allow several sections to stay open."],
      [
        "children",
        "ReactNode",
        "Required",
        "Add a Disclosure for each section. Set open on a section to show it initially.",
      ],
    ],
    parts: [
      {
        name: "Disclosure",
        element: "details",
        description: "Each row has its own summary and content.",
        props: disclosureProps,
      },
    ],
    tip: "Use multiple for independent questions. The default group closes the previous section when you open another.",
    keywords:
      "accordion disclosure FAQ progressive collapse expandable questions receipt",
  },
  {
    name: "ExternalLink",
    group: "Navigation",
    element: "a",
    description:
      "Open an external destination in a new tab with a visible arrow.",
    props: [
      [
        "variant",
        '"inline" | "reference" | "menu" | "address"',
        '"inline"',
        "Use reference for an underlined link in prose, menu for a padded row or address for a monospace identifier.",
      ],
      [
        "href",
        "string | null",
        "Required",
        "Destination URL. A null or empty value renders plain text without an arrow.",
      ],
      ["children", "ReactNode", "—", "Descriptive link text."],
    ],
    tip: "Use a trusted URL. Keep the destination clear from the link text alone.",
    keywords: "external link anchor href new tab arrow",
  },
];
