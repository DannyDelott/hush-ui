export const tableEntries = [
  {
    name: "Table",
    group: "Data display",
    element: "table",
    description:
      "Show rows in a table with a choice of horizontal scroll or a two-column grid on phones.",
    props: [
      [
        "flush",
        "boolean",
        "false",
        "Remove the outer border and radius inside a card.",
      ],
      [
        "variant",
        '"default" | "numeric" | "metrics"',
        '"default"',
        "Numeric aligns digits. Metrics adds a shorter header and room for two lines per row.",
      ],
      [
        "label",
        "string",
        "Required",
        "Names the table and its scroll region for assistive technology.",
      ],
      ["compact", "boolean", "false", "Reduces cell padding for dense data."],
      [
        "mobileLayout",
        '"scroll" | "grid"',
        '"scroll"',
        "Below 800 px, grid pairs values with their data-label attributes. Sort buttons stay above the rows.",
      ],
    ],
    tip: "Use scope on header cells. Set data-new-row to true only on new arrivals. Keep row keys stable across sorts.",
    keywords:
      "grid data rows horizontal overflow compact responsive scroll dropdown actions mobile",
  },
  {
    name: "SortHeader",
    group: "Data display",
    element: "th",
    description: "Let users sort a column with a button in its header.",
    props: [
      ["children", "ReactNode", "Required", "Column label inside the button."],
      [
        "direction",
        '"ascending" | "descending"',
        "—",
        "Current order. Omit this prop for an inactive column.",
      ],
      [
        "onSort",
        '(next: "ascending" | "descending") => void',
        "Required",
        "Receives the next direction. The first request uses ascending order.",
      ],
      ["disabled", "boolean", "false", "Prevents changes to the sort order."],
    ],
    tip: "Sort the data in the parent. Set direction on the active column only.",
    keywords: "table sort order ascending descending column header",
  },
  {
    name: "Pagination",
    group: "Data display",
    element: "nav",
    description: "Jump to either end of a list or move one page at a time.",
    props: [
      ["page", "number", "Required", "Current page number. Start at 1."],
      [
        "pageCount",
        "number",
        "—",
        "Total pages. Use this or hasNext. One page hides the controls.",
      ],
      [
        "hasNext",
        "boolean",
        "—",
        "For cursor navigation, omit pageCount and pass whether another page exists.",
      ],
      [
        "onPageChange",
        "(page: number) => void",
        "Required",
        "Receives the requested page number.",
      ],
      ["label", "string", '"Pagination"', "Names the navigation landmark."],
      [
        "disabled",
        "boolean",
        "false",
        "Locks all buttons without changing the current page.",
      ],
    ],
    tip: "Reset the page when filters change. For an empty result, show a message and omit Pagination.",
    keywords: "pager table rows limit previous next navigation",
  },
];
