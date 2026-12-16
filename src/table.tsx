import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";
import { IconButton } from "./controls.js";

type TableProps = ComponentPropsWithoutRef<"table"> & {
  label: string;
  compact?: boolean;
  mobileLayout?: "scroll" | "grid";
};

export const Table = forwardRef<HTMLTableElement, TableProps>(function Table(
  { label, compact = false, mobileLayout = "scroll", className = "", ...props },
  ref,
) {
  return (
    <div
      className="sh-table-scroll"
      role="region"
      aria-label={label}
      tabIndex={0}
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse" || !(event.target instanceof Element))
          return;
        const row = event.target.closest<HTMLTableRowElement>("tbody > tr");
        if (!row) return;
        const bounds = row.getBoundingClientRect();
        row.style.setProperty("--sh-row-x", event.clientX - bounds.left + "px");
      }}
    >
      <table
        ref={ref}
        aria-label={label}
        className={`sh-table ${className}`}
        data-compact={compact}
        data-mobile={mobileLayout}
        {...props}
      />
    </div>
  );
});

type Direction = "ascending" | "descending";

export function SortHeader({
  direction,
  onSort,
  children,
  disabled = false,
  ...props
}: Omit<ComponentPropsWithoutRef<"th">, "aria-sort" | "children" | "scope"> & {
  direction?: Direction;
  onSort: (next: Direction) => void;
  children: ReactNode;
  disabled?: boolean;
}) {
  const next = direction === "ascending" ? "descending" : "ascending";
  return (
    <th {...props} scope="col" aria-sort={direction}>
      <button
        type="button"
        className="sh-sort"
        disabled={disabled}
        onClick={() => onSort(next)}
      >
        {children}
        <svg
          width="12"
          height="12"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {direction ? (
            <path
              transform={
                direction === "descending" ? "rotate(180 8 8)" : undefined
              }
              d="m3 10 5-5 5 5"
            />
          ) : (
            <path opacity=".4" d="m5 6 3-3 3 3m-6 4 3 3 3-3" />
          )}
        </svg>
      </button>
    </th>
  );
}

export function Pagination({
  page,
  pageCount,
  hasNext,
  onPageChange,
  label = "Pagination",
  disabled = false,
}: {
  page: number;
  onPageChange: (page: number) => void;
  label?: string;
  disabled?: boolean;
} & (
  | { pageCount: number; hasNext?: never }
  | { pageCount?: never; hasNext: boolean }
)) {
  if (
    !Number.isSafeInteger(page) ||
    page < 1 ||
    (pageCount !== undefined &&
      (!Number.isSafeInteger(pageCount) || page > pageCount))
  ) {
    throw new RangeError(
      "Use a whole page number from 1 through the total page count.",
    );
  }
  if (pageCount === 1) return null;

  function action(label: string, target: number, path: string) {
    return (
      <IconButton
        variant="ghost"
        size="sm"
        aria-label={label}
        disabled={
          disabled ||
          target < 1 ||
          (pageCount === undefined
            ? target > page && !hasNext
            : target > pageCount) ||
          target === page
        }
        onClick={() => onPageChange(target)}
      >
        <svg aria-hidden="true" width="12" height="12" viewBox="0 0 16 16">
          <path
            d={path}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </IconButton>
    );
  }

  return (
    <nav className="sh-pagination" aria-label={label}>
      {pageCount !== undefined &&
        action("First page", 1, "M8 3 3 8l5 5m5-10-5 5 5 5")}
      {action("Previous page", page - 1, "M10 3 5 8l5 5")}
      <span role="status" aria-atomic="true">
        <span className="sh-page-label">
          Page {page}
          {pageCount !== undefined && " of " + pageCount}
        </span>
        <span aria-hidden="true">
          {pageCount === undefined ? "Page " + page : page + " / " + pageCount}
        </span>
      </span>
      {action("Next page", page + 1, "m6 3 5 5-5 5")}
      {pageCount !== undefined &&
        action("Last page", pageCount, "m3 3 5 5-5 5m5-10 5 5-5 5")}
    </nav>
  );
}
