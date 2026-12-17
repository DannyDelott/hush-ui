export const statsEntries = [
  {
    name: "Stats",
    group: "Data display",
    element: "dl",
    description:
      "Compare related values in a strip that adapts to the available width.",
    props: [
      [
        "variant",
        '"default" | "summary" | "asset" | "compact"',
        '"default"',
        "Use summary for a dense grid of metrics, asset for token amounts and compact for borderless details.",
      ],
    ],
    parts: [
      {
        name: "Stats.Item",
        element: "div",
        description: "Pairs a label with a value in the definition list.",
        props: [
          [
            "icon",
            "ReactNode",
            "—",
            "Artwork next to the label. Provide the full name in the label.",
          ],
          [
            "description",
            "ReactNode",
            "—",
            "Secondary value, unit or context below the main value.",
          ],
          ["label", "string", "Required", "Names the metric."],
          [
            "value",
            "ReactNode",
            "Required",
            "Displays a value, a formatted number or a placeholder.",
          ],
          [
            "tone",
            '"neutral" | "success" | "error"',
            '"neutral"',
            "Sets the value color. Include a sign or a label to convey its meaning.",
          ],
          [
            "info",
            "ReactNode",
            "—",
            "Adds a focusable information icon with a tooltip.",
          ],
        ],
      },
    ],
    tip: "Use short labels. Pass values at the precision you need. Long numbers wrap to stay visible.",
    keywords:
      "metrics summary statistics totals key figures balance dashboard values",
  },
];
