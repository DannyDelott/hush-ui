import React from "react";
import { Input } from "../../src/index.tsx";

export default function Example() {
  return (
    <label className="text-[calc(0.75*var(--sh-unit))] leading-[1.35]">
      User address
      <Input
        maxLength={128}
        spellCheck={false}
        className="ms-[calc(0.5*var(--sh-unit))] w-auto max-w-full py-[calc(0.5*var(--sh-unit))] text-base leading-[1.35] min-[800px]:text-[calc(.75*var(--sh-unit))]"
        autoComplete="off"
      />
    </label>
  );
}
