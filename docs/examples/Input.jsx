import React from "react";
import { Input } from "../../src/index.tsx";

export default function Example() {
  return (
    <label className="flex w-full max-w-96 flex-wrap items-center gap-2 text-xs">
      User address
      <Input
        maxLength={128}
        spellCheck={false}
        className="min-w-36 flex-1"
        autoComplete="off"
      />
    </label>
  );
}
