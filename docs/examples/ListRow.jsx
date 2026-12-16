import React from "react";
import { ListRow, AssetIcon, FormattedNumber } from "../../src/index.tsx";
import eth from "cryptocurrency-icons/svg/color/eth.svg";

export default function Example() {
  return (
    <div className="w-full max-w-96 px-5">
      <ListRow
        description={<span className="mt-1 block font-mono">0x1234…5678</span>}
        leading={<AssetIcon symbol="ETH" src={eth} />}
        trailing={
          <div className="text-right text-sh-action">
            <FormattedNumber value={125n} decimals={2} />
            <small className="mt-1">
              <FormattedNumber value={2500n} prefix="$" />
            </small>
          </div>
        }
      >
        <strong className="font-semibold">ETH</strong>
      </ListRow>
    </div>
  );
}
