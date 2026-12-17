import { forwardRef, type ComponentPropsWithoutRef } from "react";
import { Heading, Text } from "./typography.js";

function container(name: string) {
  return forwardRef<HTMLDivElement, ComponentPropsWithoutRef<"div">>(
    function CardPart({ className = "", ...props }, ref) {
      return (
        <div {...props} className={`sh-card${name} ${className}`} ref={ref} />
      );
    },
  );
}

function Title({
  className = "",
  ...props
}: Omit<ComponentPropsWithoutRef<typeof Heading>, "size">) {
  return (
    <Heading {...props} size="title" className={`sh-card-title ${className}`} />
  );
}

function Description({
  className = "",
  ...props
}: ComponentPropsWithoutRef<"p">) {
  return (
    <Text
      {...props}
      as="p"
      variant="note"
      muted
      className={`sh-card-description ${className}`}
    />
  );
}

const Surface = forwardRef<
  HTMLDivElement,
  ComponentPropsWithoutRef<"div"> & { flush?: boolean }
>(function Surface({ flush = false, className = "", ...props }, ref) {
  return (
    <div
      {...props}
      ref={ref}
      data-flush={flush || undefined}
      className={`sh-card ${className}`}
    />
  );
});
export const Card = Object.assign(Surface, {
  Header: container("-header"),
  Title,
  Description,
  Body: container("-body"),
  Actions: container("-actions"),
  Footer: container("-footer"),
});
