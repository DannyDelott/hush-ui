export const cardEntries = [
  {
    name: "Card",
    group: "Display",
    element: "div",
    description: "Group related information and actions in a single surface.",
    props: [
      [
        "flush",
        "boolean",
        "false",
        "Remove outer padding and clip content at the rounded corners.",
      ],
    ],
    parts: [
      {
        name: "Card.Header",
        element: "div",
        description:
          "Groups a title, optional description and actions in a flexible header.",
        props: [],
      },
      {
        name: "Card.Title",
        element: "h2",
        description: "Provides a semantic heading for the card.",
        props: [
          [
            "level",
            "1 | 2 | 3 | 4 | 5 | 6",
            "2",
            "Choose a heading level that fits the surrounding document.",
          ],
        ],
      },
      {
        name: "Card.Description",
        element: "p",
        description:
          "Adds supporting text beneath the title or inside the body.",
        props: [],
      },
      {
        name: "Card.Body",
        element: "div",
        description:
          "Contains the main content. Adjacent bodies have a divider between them.",
        props: [],
      },
      {
        name: "Card.Actions",
        element: "div",
        description:
          "Aligns a group of controls to the end of the header or footer and wraps them when space is limited.",
        props: [],
      },
      {
        name: "Card.Footer",
        element: "div",
        description:
          "Separates a note or final actions from the body with a horizontal rule.",
        props: [],
      },
    ],
    tip: "Use Card alone for a padded surface. Place Header, Body and Footer directly inside Card when you need sections.",
    keywords:
      "panel surface container header title description body actions footer layout",
  },
];
