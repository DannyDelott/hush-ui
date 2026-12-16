export function validatePrecision(precision?: number) {
  if (
    precision !== undefined &&
    (!Number.isSafeInteger(precision) || precision < 0)
  )
    throw new RangeError("Precision must be a nonnegative integer.");
}

export function decimalText(text: string, precision?: number) {
  const next = text.replace(",", ".");
  if (!/^\d*(?:\.\d*)?$/.test(next)) return;
  const point = next.indexOf(".");
  if (
    point !== -1 &&
    precision !== undefined &&
    (precision === 0 || next.length - point - 1 > precision)
  )
    return;
  return next;
}
