import React from "react";
import { FormattedNumber } from "../../../src/index.tsx";

export default function Example() {
  return (
    <dl className="grid grid-cols-2 items-center gap-3">
      <dt>Pending</dt>
      <dd>
        <FormattedNumber value={undefined} loading />
      </dd>
      <dt>Unavailable</dt>
      <dd>
        <FormattedNumber value={null} prefix="$" />
      </dd>
      <dt>Zero during refresh</dt>
      <dd>
        <FormattedNumber value={0n} prefix="$" loading />
      </dd>
    </dl>
  );
}
