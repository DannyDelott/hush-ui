import React from "react";
import { Card, Theme } from "../../../src/index.tsx";

export default function Example() {
  return (
    <div className="flex w-full max-w-lg flex-wrap gap-3">
      {["dark", "light"].map((mode) => (
        <Theme key={mode} mode={mode} className="contents">
          <Card className="flex-1 basis-48">
            <strong className="text-lg capitalize">{mode}</strong>
            <div className="mt-4 flex gap-2" aria-hidden="true">
              <span className="h-12 flex-1 rounded-xl bg-sh-fill" />
              <span className="h-12 flex-1 rounded-xl bg-sh-line" />
              <span className="h-12 flex-1 rounded-xl bg-sh-primary" />
            </div>
          </Card>
        </Theme>
      ))}
    </div>
  );
}
