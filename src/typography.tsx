import type { ComponentPropsWithoutRef } from "react";

type HeadingProps = ComponentPropsWithoutRef<"h2"> & {
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  size?: "sm" | "md" | "lg" | "title";
};

export function Heading({
  level = 2,
  size = "md",
  className = "",
  ...props
}: HeadingProps) {
  const Tag = `h${level}` as const;
  return (
    <Tag {...props} className={`sh-heading ${className}`} data-size={size} />
  );
}

type TextProps = ComponentPropsWithoutRef<"span"> & {
  as?: "span" | "p" | "small";
  variant?: "body" | "note" | "caption" | "control" | "label";
  muted?: boolean;
  tone?: "label" | "muted";
};

export function Text({
  as: Tag = "span",
  variant = "body",
  muted = false,
  tone = muted ? "muted" : undefined,
  className = "",
  ...props
}: TextProps) {
  return (
    <Tag
      {...props}
      className={`sh-text ${className}`}
      data-variant={variant}
      data-tone={tone}
    />
  );
}

type DataTextProps = ComponentPropsWithoutRef<"span"> & {
  tone?: "muted" | "success";
  variant?: "value" | "compact" | "strong" | "metric" | "amount";
};

export function DataText({
  variant = "value",
  tone,
  className = "",
  ...props
}: DataTextProps) {
  return (
    <span
      {...props}
      className={`sh-data-text ${className}`}
      data-tone={tone}
      data-variant={variant}
    />
  );
}
