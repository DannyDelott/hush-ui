import React from "react";
import { Input } from "../../src/index.tsx";

export default function Example() {
  return (
    <label className="grid w-full max-w-80 gap-2">
      Account name
      <Input placeholder="Main account" autoComplete="off" />
    </label>
  );
}
