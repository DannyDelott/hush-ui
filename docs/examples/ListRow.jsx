import React from "react";
import { ListRow, AssetIcon, FormattedNumber } from "../../src/index.tsx";
import eth from "cryptocurrency-icons/svg/color/eth.svg";

export default function Example() {
  return (
    <ListRow
      variant="asset"
      className="w-full max-w-96"
      description={
        <span className="font-[family-name:var(--sh-mono,var(--sh-default-mono))]">
          0x1234…5678
        </span>
      }
      leading={<AssetIcon symbol="ETH" src={eth} />}
      trailing={
        <>
          <FormattedNumber value={125n} decimals={2} />
          <small>
            <FormattedNumber value={2500n} prefix="$" />
          </small>
        </>
      }
    >
      <span>ETH</span>
    </ListRow>
  );
}
