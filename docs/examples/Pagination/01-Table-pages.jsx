import React, { useState } from "react";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import sol from "cryptocurrency-icons/svg/color/sol.svg";
import btc from "cryptocurrency-icons/svg/color/btc.svg";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";
import { IconStack, Pagination, Table } from "../../../src/index.tsx";

const markets = [
  { symbol: "ETH", icon: eth, fee: "0.05%" },
  { symbol: "SOL", icon: sol, fee: "0.30%" },
  { symbol: "BTC", icon: btc, fee: "0.05%" },
];

export default function Example() {
  const [page, setPage] = useState(1);
  const start = (page - 1) * 2;
  return (
    <div className="grid w-full min-w-0 overflow-hidden rounded-3xl border border-sh-edge bg-sh-panel">
      <Table label="Markets">
        <thead>
          <tr>
            <th scope="col">#</th>
            <th scope="col">Market</th>
          </tr>
        </thead>
        <tbody>
          {markets
            .slice(start, start + 2)
            .map(({ symbol, icon, fee }, index) => (
              <tr key={symbol}>
                <td>{start + index + 1}</td>
                <th scope="row">
                  <span className="flex min-h-11 items-center gap-2 min-[800px]:gap-3">
                    <IconStack>
                      <img src={icon} alt="" />
                      <img src={usdc} alt="" />
                    </IconStack>
                    <span className="grid gap-1 text-left">
                      <span className="text-sm font-medium whitespace-nowrap">
                        {symbol} / USDCx
                      </span>
                      <span className="text-xs font-normal text-sh-muted">
                        {fee}
                      </span>
                    </span>
                  </span>
                </th>
              </tr>
            ))}
        </tbody>
      </Table>
      <Pagination
        label="Market pages"
        page={page}
        pageCount={Math.ceil(markets.length / 2)}
        onPageChange={setPage}
      />
    </div>
  );
}
