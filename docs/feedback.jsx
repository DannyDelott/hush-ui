const tone = [
  "tone",
  '"neutral" | "success" | "warning" | "error"',
  '"neutral"',
  "Sets the status color.",
];
const action = [
  "action",
  "ReactNode",
  "—",
  "Adds a control for the next action.",
];
export const feedbackEntries = [
  {
    name: "AnnouncementBanner",
    group: "Feedback",
    description: "Show a short update above the header with an optional link.",
    element: "div",
    props: [
      [
        "children",
        "string",
        "Required",
        "The message repeats visually. Screen readers read it once.",
      ],
      [
        "action",
        "{ label: string; href: string }",
        "—",
        "Adds a fixed link after the message.",
      ],
      ["dismissible", "boolean", "true", "Show the close button."],
      ["onDismiss", "() => void", "—", "Runs when the user closes the banner."],
    ],
    tip: "Hover or focus a control to pause the message. With reduced motion, the message stays still and wraps on phones. Use the example reset button to restore a closed banner.",
    keywords: "ticker marquee promotion notice header",
  },
  {
    name: "Alert",
    group: "Feedback",
    description: "Explain a result or a problem where the user can act on it.",
    element: "div",
    props: [
      ["title", "string", "—", "Adds a heading above the message."],
      [
        "variant",
        '"tinted" | "panel"',
        '"tinted"',
        "Choose a tone background or a neutral panel.",
      ],
      [
        "icon",
        "ReactNode",
        "—",
        "Place a decorative icon before a short text message.",
      ],
      ["className", "string", "—", "Set classes on the alert surface."],
      [
        "children",
        "ReactNode",
        "Required",
        "Explains what happened and what the user can do.",
      ],
      tone,
      action,
    ],
    tip: "Use the error tone for urgent problems. The other tones announce updates politely.",
    keywords: "warning status error notice inline retry",
  },
  {
    name: "NonIdealState",
    group: "Feedback",
    description:
      "Explain why content is absent and give the user a way forward.",
    element: "section",
    props: [
      ["title", "string", "Required", "Names the state in a visible heading."],
      [
        "description",
        "ReactNode",
        "—",
        "Explains why the content is absent or how to proceed.",
      ],
      ["icon", "ReactNode", "—", "Adds a decorative icon above the title."],
      action,
      ["label", "string", "—", "Adds a short context label above the title."],
      [
        "variant",
        '"default" | "card" | "compact"',
        '"default"',
        "Centers the content by default. Use card for a separate panel or compact for a small area.",
      ],
      [
        "role",
        '"status" | "alert"',
        '"status"',
        "Use alert to announce an urgent error immediately.",
      ],
    ],
    tip: "Distinguish an empty result from a failed request. Offer a retry action when the request fails.",
    keywords:
      "empty state no matches search results unavailable retry permission access error no data",
  },
  {
    name: "Spinner",
    group: "Feedback",
    description:
      "Indicate that a task has started when its duration is unknown.",
    element: "span",
    props: [
      [
        "label",
        "string",
        '"Loading"',
        "Names the task for assistive technology.",
      ],
      [
        "size",
        '"sm" | "md" | "lg"',
        '"md"',
        "Sets the diameter of the spinner.",
      ],
    ],
    tip: "Name the task in the label. The spinner stays still when the user requests reduced motion.",
    keywords: "loading busy wait indeterminate",
  },
  {
    name: "Progress",
    group: "Feedback",
    description: "Show task progress as a bar or a ring.",
    element: "progress",
    props: [
      [
        "label",
        "string",
        "Required",
        "Gives the progress indicator an accessible name.",
      ],
      [
        "value",
        "number",
        "—",
        "The amount complete. Omit this prop when progress is unknown.",
      ],
      [
        "max",
        "number",
        "100",
        "The total amount of work. Use a positive number.",
      ],
      [
        "variant",
        '"bar" | "track" | "ring"',
        '"bar"',
        "Choose a bar, a slim track for a timer, or an SVG ring.",
      ],
      [
        "size",
        '"md" | "lg"',
        '"md"',
        "Set the ring diameter and label size. Bars ignore this prop.",
      ],
    ],
    tip: "Use the same units for value and max. Show a visible count if users need exact numbers.",
    keywords: "percent completion loading ring bar steps",
  },
  {
    name: "StatusDot",
    group: "Feedback",
    description: "Pair a small color indicator with a visible status.",
    element: "span",
    props: [
      ["label", "string", "Required", "Names the status beside the dot."],
      tone,
    ],
    tip: "Use a label that describes the state without the color.",
    keywords: "connected wallet transaction confirmed status network dot",
  },
  {
    name: "StepList",
    group: "Feedback",
    description: "Show completed, current, and future steps in order.",
    element: "ol",
    props: [
      [
        "steps",
        'readonly { label: string; status: "complete" | "current" | "submitted" | "upcoming" | "error"; detail?: ReactNode }[]',
        "Required",
        "Give each step a unique label. Set at most one step to current.",
      ],
    ],
    tip: "Use submitted for a step that awaits confirmation. Keep completed steps visible if a later step fails.",
    keywords: "sequence timeline checklist stages retry progress",
  },
];
