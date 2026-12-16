import React from "react";
import { Theme } from "../../../src/index.tsx";

export default function Example() {
  return (
    <div className="flex w-full max-w-lg flex-wrap gap-3">
      {["dark", "light"].map((mode) => (
        <Theme
          key={mode}
          mode={mode}
          className="flex-1 basis-48 rounded-3xl border border-[var(--sh-edge)] p-5"
        >
          <strong className="text-lg capitalize">{mode}</strong>
          <div className="mt-4 flex gap-2" aria-hidden="true">
            <span className="h-12 flex-1 rounded-xl bg-[var(--sh-fill)]" />
            <span className="h-12 flex-1 rounded-xl bg-[var(--sh-line)]" />
            <span className="h-12 flex-1 rounded-xl bg-[var(--sh-primary)]" />
          </div>
        </Theme>
      ))}
    </div>
  );
}
