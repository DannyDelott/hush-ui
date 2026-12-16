import React from "react";
import { FormattedNumber } from "../../src/index.tsx";

export default function Example() {
  return <FormattedNumber value={123456n} decimals={2} prefix="$" />;
}
