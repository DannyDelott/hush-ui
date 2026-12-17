import React from "react";
import { Card, Theme } from "../../../src/index.tsx";

export default function Example() {
  return (
    <Theme mode="dark" className="contents">
      <Card className="w-full max-w-sm">
        <div className="mb-4 flex items-center justify-between">
          <strong>Original swap</strong>
          <span className="text-sm text-sh-muted">10:25 UTC</span>
        </div>
        <Theme mode="light" className="contents">
          <Card>
            <dl className="grid grid-cols-[1fr_auto] gap-2 text-sm tabular-nums text-sh-muted [&>dd]:text-right [&>dd]:text-sh-strong">
              <dt>Sold</dt>
              <dd>1.25 ETH</dd>
              <dt>Bought</dt>
              <dd>2,500 USDC</dd>
              <dt>Confirmed</dt>
              <dd>1 min ago</dd>
            </dl>
          </Card>
        </Theme>
      </Card>
    </Theme>
  );
}
