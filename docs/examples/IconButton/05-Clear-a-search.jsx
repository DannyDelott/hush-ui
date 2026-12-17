import React, { useState } from "react";
import { SearchInput } from "../../../src/index.tsx";

export default function Example() {
  const [query, setQuery] = useState("Ethereum");
  return (
    <div className="w-full max-w-xs">
      <SearchInput
        aria-label="Search assets"
        placeholder="Search assets"
        value={query}
        onValueChange={setQuery}
      />
    </div>
  );
}
