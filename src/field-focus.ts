import type { MouseEvent } from "react";

export function focusField({
  currentTarget,
  target,
  defaultPrevented,
}: MouseEvent<HTMLDivElement>) {
  if (
    defaultPrevented ||
    !(target instanceof Element) ||
    !currentTarget.contains(target)
  )
    return;
  if (
    target.closest(
      "input, textarea, select, button, a, label, [role=combobox], [role=button], [contenteditable]:not([contenteditable=false]), [data-input-focus-ignore], .sh-amount-note, .sh-amount-balance-value",
    )
  )
    return;
  const input = currentTarget.querySelector<HTMLInputElement>(
    "input[data-sh-field]",
  );
  if (input && !input.disabled && !input.readOnly)
    input.focus({ preventScroll: true });
}
