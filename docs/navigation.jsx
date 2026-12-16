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
    props: [
      ["summary", "ReactNode", "Required", "Visible label for the control."],
      [
        "children",
        "ReactNode",
        "—",
        "Content that appears when the user expands the summary.",
      ],
    ],
    tip: "Use the same unique name on related disclosures to let only one stay open at a time.",
    keywords: "disclosure accordion collapse expandable summary details",
  },
  {
    name: "ExternalLink",
    group: "Navigation",
    element: "a",
    description:
      "Open an external destination in a new tab with a visible arrow.",
    props: [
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
