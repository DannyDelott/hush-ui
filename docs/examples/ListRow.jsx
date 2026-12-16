import React from "react";
import { ListRow, AssetIcon, FormattedNumber } from "../../src/index.tsx";
import eth from "cryptocurrency-icons/svg/color/eth.svg";

export default function Example() {
  return (
    <div className="w-full max-w-80">
      <ListRow
        description="Ethereum"
        leading={<AssetIcon symbol="ETH" src={eth} />}
        trailing={<FormattedNumber value={125n} decimals={2} />}
      >
        ETH
      </ListRow>
    </div>
  );
}
