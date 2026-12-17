export const typographyEntries = [
  {
    name: "Heading",
    group: "Typography",
    element: "h2",
    description: "Choose a heading level and a visual size independently.",
    props: [
      [
        "level",
        "1 | 2 | 3 | 4 | 5 | 6",
        "2",
        "Selects the HTML heading from h1 through h6.",
      ],
      [
        "size",
        '"sm" | "md" | "lg" | "title"',
        '"md"',
        "Selects the visual scale. The title size stays at 22 pixels.",
      ],
    ],
    tip: "Choose the level from the document outline. Use the size to change emphasis without skipping a level.",
    keywords: "title headline heading hierarchy h1 h2 h3 section",
  },
  {
    name: "Text",
    group: "Typography",
    element: "span",
    description: "Set the rhythm and emphasis of paragraphs, notes and labels.",
    props: [
      [
        "as",
        '"span" | "p" | "small"',
        '"span"',
        "Selects an inline element, a paragraph or a side note.",
      ],
      [
        "variant",
        '"body" | "note" | "caption" | "control" | "label"',
        '"body"',
        "Sets the font size, weight and line height.",
      ],
      [
        "tone",
        '"label" | "muted"',
        "—",
        "Use label for supporting copy and muted for secondary details. Omit to inherit the parent color.",
      ],
      [
        "muted",
        "boolean",
        "false",
        "Uses the muted color unless you specify a tone.",
      ],
    ],
    tip: "Use a native label to name a form control. The label variant only changes the appearance.",
    keywords: "body paragraph caption note label inline prose muted small",
  },
  {
    name: "DataText",
    group: "Typography",
    element: "span",
    description:
      "Align digits and emphasize values without changing their precision.",
    props: [
      [
        "variant",
        '"value" | "compact" | "strong" | "metric" | "amount"',
        '"value"',
        "Metric and amount use a monospace font. All variants request equal-width digits.",
      ],
      [
        "tone",
        '"muted" | "success"',
        "—",
        "Use muted for context and success for a gain. Omit to inherit the parent color.",
      ],
    ],
    tip: "Pass the exact text to display. Set --sh-mono on the theme to use a custom monospace font.",
    keywords: "numeric tabular digits amount number monospace metric data",
  },
];
