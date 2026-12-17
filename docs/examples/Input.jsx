import React from "react";
import { Input } from "../../src/index.tsx";

export default function Example() {
  return (
    <label className="text-[calc(0.75*var(--sh-unit))] leading-[1.35]">
      User address
      <Input
        maxLength={128}
        spellCheck={false}
        variant="compact"
        className="ms-2"
        autoComplete="off"
      />
    </label>
  );
}
