import React, { useState } from "react";
import { SearchInput } from "../../../src/index.tsx";

export default function Example() {
  const [query, setQuery] = useState("");
  return (
    <div className="w-full sm:w-[240px]">
      <SearchInput
        aria-label="Search liquidity pools"
        placeholder="Search Markets"
        variant="field"
        value={query}
        onValueChange={setQuery}
      />
    </div>
  );
}
