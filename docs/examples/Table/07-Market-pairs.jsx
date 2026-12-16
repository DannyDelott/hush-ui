import React, { useState } from "react";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import sol from "cryptocurrency-icons/svg/color/sol.svg";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";
import { IconStack, SortHeader, Table, Tooltip } from "../../../src/index.tsx";

const markets = [
  {
    symbol: "ETH",
    icon: eth,
    fee: "0.05%",
    tvl: 824000,
    apr: "4.81%",
    volume: "$91,210",
    weekly: "$638,880",
    fees: "$319.44",
  },
  {
    symbol: "SOL",
    icon: sol,
    fee: "0.30%",
    tvl: 391308,
    apr: "8.24%",
    volume: "$27,102",
    weekly: "$189,713",
    fees: "$569.14",
  },
];

export default function Example() {
  const [direction, setDirection] = useState("descending");
  const rows = [...markets].sort((a, b) =>
    direction === "descending" ? b.tvl - a.tvl : a.tvl - b.tvl,
  );
  return (
    <Table
      label="Liquidity pools"
      mobileLayout="grid"
      className="text-sm tabular-nums min-[800px]:[&_tbody_td]:py-3 max-[800px]:[&_tbody_tr]:gap-3 min-[600px]:max-[800px]:[&_tbody_tr]:grid-cols-3"
    >
      <thead>
        <tr>
          <th scope="col" className="hidden min-[800px]:table-cell">
            #
          </th>
          <th scope="col">Market</th>
          <SortHeader
            direction={direction}
            onSort={setDirection}
            className="justify-end"
          >
            TVL
          </SortHeader>
          <th scope="col" className="text-end">
            APR
          </th>
          <th scope="col" className="text-end">
            24H Volume
          </th>
          <th scope="col" className="text-end">
            7D Volume
          </th>
          <th scope="col" className="text-end">
            7D Fees
          </th>
        </tr>
      </thead>
      <tbody>
        {rows.map(
          ({ symbol, icon, fee, tvl, apr, volume, weekly, fees }, index) => (
            <tr key={symbol}>
              <th
                scope="row"
                className="hidden! text-xs text-sh-muted min-[800px]:table-cell!"
              >
                {index + 1}
              </th>
              <td>
                <div className="flex min-h-12 items-center gap-2 min-[800px]:gap-3">
                  <IconStack>
                    <img src={icon} alt="" />
                    <img src={usdc} alt="" />
                  </IconStack>
                  <div className="grid gap-1">
                    <span className="text-sm font-medium">
                      {symbol} / USDCx
                    </span>
                    <Tooltip label="Fee on each swap in this pool">
                      <button
                        type="button"
                        className="cursor-help justify-self-start text-xs text-sh-muted"
                      >
                        {fee}
                      </button>
                    </Tooltip>
                  </div>
                </div>
              </td>
              <td data-label="TVL" className="min-[800px]:text-end">
                ${tvl.toLocaleString("en-US")}
              </td>
              <td
                data-label="APR"
                className="text-end text-sh-success max-[600px]:col-start-2 max-[600px]:row-start-1"
              >
                {apr}
              </td>
              <td
                data-label="24H Volume"
                className="max-[600px]:text-end min-[800px]:text-end"
              >
                {volume}
              </td>
              <td data-label="7D Volume" className="min-[600px]:text-end">
                {weekly}
              </td>
              <td data-label="7D Fees" className="text-end">
                {fees}
              </td>
            </tr>
          ),
        )}
      </tbody>
    </Table>
  );
}
