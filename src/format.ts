export function formatUnits(
  value: bigint | null | undefined,
  decimals: number,
): string {
  if (!Number.isInteger(decimals) || decimals < 0 || decimals > 255) {
    throw new RangeError("Use 0 to 255 decimal places.");
  }
  if (value == null) return "—";
  if (typeof value !== "bigint")
    throw new TypeError("Use bigint for base units.");
  if (!decimals) return value.toString();

  const sign = value < 0n ? "-" : "";
  const digits = (value < 0n ? -value : value)
    .toString()
    .padStart(decimals + 1, "0");
  const fraction = digits.slice(-decimals).replace(/0+$/, "");
  return sign + digits.slice(0, -decimals) + (fraction ? "." + fraction : "");
}

export function shortenAddress(address: string, head = 6, tail = 4): string {
  if (![head, tail].every((n) => Number.isSafeInteger(n) && n > 0)) {
    throw new RangeError("Use positive integers for both lengths.");
  }
  return address.length <= head + tail + 1
    ? address
    : address.slice(0, head) + "…" + address.slice(-tail);
}
