import React, { useState } from "react";
import { SearchInput } from "../../src/index.tsx";

export default function Example() {
  const [query, setQuery] = useState("");
  return (
    <div className="w-full max-w-80">
      <SearchInput
        aria-label="Search files"
        placeholder="Search files"
        value={query}
        onValueChange={setQuery}
      />
    </div>
  );
}
