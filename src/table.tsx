import {
  ChevronDown,
  ChevronUp,
  ChevronsUpDown,
  ChevronsLeft,
  ChevronsRight,
  ChevronLeft,
  ChevronRight,
  type LucideIcon,
} from "lucide-react";
import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";
import { IconButton } from "./controls.js";

type TableProps = ComponentPropsWithoutRef<"table"> & {
  label: string;
  flush?: boolean;
  variant?: "default" | "numeric" | "metrics";
  compact?: boolean;
  mobileLayout?: "scroll" | "grid";
};

export const Table = forwardRef<HTMLTableElement, TableProps>(function Table(
  {
    label,
    flush = false,
    variant = "default",
    compact = false,
    mobileLayout = "scroll",
    className = "",
    ...props
  },
  ref,
) {
  return (
    <div
      className="sh-table-scroll"
      data-flush={flush || undefined}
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
        data-variant={variant}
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
  const Icon = !direction
    ? ChevronsUpDown
    : direction === "descending"
      ? ChevronDown
      : ChevronUp;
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
        <Icon aria-hidden="true" size={12} />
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
  if (pageCount === 1 || (page === 1 && hasNext === false)) return null;

  function action(label: string, target: number, Icon: LucideIcon) {
    return (
      <IconButton
        variant="secondary"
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
        <Icon aria-hidden="true" size={12} />
      </IconButton>
    );
  }

  return (
    <nav
      className="sh-pagination"
      data-cursor={pageCount === undefined || undefined}
      aria-label={label}
    >
      {action("First page", 1, ChevronsLeft)}
      {action("Previous page", page - 1, ChevronLeft)}
      <span role="status" aria-atomic="true">
        <span className="sh-page-label">
          Page {page}
          {pageCount !== undefined && " of " + pageCount}
        </span>
        <span aria-hidden="true">
          {pageCount === undefined ? (
            <>Page {page}</>
          ) : (
            <>
              {page} / {pageCount}
            </>
          )}
        </span>
      </span>
      {action("Next page", page + 1, ChevronRight)}
      {pageCount !== undefined && action("Last page", pageCount, ChevronsRight)}
    </nav>
  );
}
