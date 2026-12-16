import React from "react";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";
import { IconStack, Table } from "../../src/index.tsx";

export default function Example() {
  return (
    <Table label="Markets" className="min-w-48">
      <thead>
        <tr>
          <th scope="col">Market</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td className="py-3">
            <div className="flex min-h-11 items-center gap-2 min-[800px]:gap-3">
              <IconStack>
                <img src={eth} alt="" />
                <img src={usdc} alt="" />
              </IconStack>
              <div className="grid gap-1">
                <span className="text-sm font-medium">ETH / USDCx</span>
                <span className="text-xs leading-[18px] text-[var(--sh-muted)]">
                  0.05%
                </span>
              </div>
            </div>
          </td>
        </tr>
      </tbody>
    </Table>
  );
}
