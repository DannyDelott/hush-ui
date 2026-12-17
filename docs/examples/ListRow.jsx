import React from "react";
import { ListRow, AssetIcon, FormattedNumber } from "../../src/index.tsx";
import eth from "cryptocurrency-icons/svg/color/eth.svg";

export default function Example() {
  return (
    <ListRow
      className="group min-h-[calc(3.5*var(--sh-unit))] w-full max-w-96 gap-[calc(.75*var(--sh-unit))] px-[calc(1.25*var(--sh-unit))] py-[calc(.875*var(--sh-unit))] text-[calc(.875*var(--sh-unit))] leading-normal tabular-nums hover:bg-sh-text/[.04] motion-safe:transition-colors motion-safe:duration-400 motion-safe:ease-[ease] hover:transition-none [&_small]:mt-[calc(.25*var(--sh-unit))] [&_small]:text-[calc(.75*var(--sh-unit))] [&_small]:leading-[1.35]"
      description={
        <span className="font-[family-name:var(--sh-mono,var(--sh-default-mono))]">
          0x1234…5678
        </span>
      }
      leading={<AssetIcon symbol="ETH" src={eth} />}
      trailing={
        <div className="text-right text-sh-label group-hover:text-sh-text motion-safe:transition-colors motion-safe:duration-400 motion-safe:ease-[ease] group-hover:transition-none">
          <FormattedNumber value={125n} decimals={2} />
          <small>
            <FormattedNumber value={2500n} prefix="$" />
          </small>
        </div>
      }
    >
      <strong className="font-medium">ETH</strong>
    </ListRow>
  );
}
