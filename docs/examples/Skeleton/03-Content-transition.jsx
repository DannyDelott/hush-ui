import React, { useState } from "react";
import { Button, DataText, Skeleton, Text } from "../../../src/index.tsx";

export default function Example() {
  const [ready, setReady] = useState(false);
  return (
    <div className="grid w-full max-w-64 gap-5">
      <div className="grid gap-0.5 bg-sh-panel px-4 py-3 sm:px-5 sm:py-4">
        <Text variant="caption" muted>
          Wallet Balance
        </Text>
        <div role="status" className="flex h-9 items-center">
          {ready ? (
            <DataText variant="strong" tone="success">
              $8.67
            </DataText>
          ) : (
            <>
              <span className="sr-only">Loading balance</span>
              <Skeleton shape="line" className="w-20" />
            </>
          )}
        </div>
      </div>
      <Button variant="secondary" onClick={() => setReady(!ready)}>
        {ready ? "Show placeholder" : "Show balance"}
      </Button>
    </div>
  );
}
