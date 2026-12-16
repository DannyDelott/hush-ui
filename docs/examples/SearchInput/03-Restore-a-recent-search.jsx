import React, { useState } from "react";
import { SearchInput, Button } from "../../../src/index.tsx";

export default function Example() {
  const [query, setQuery] = useState("");
  return (
    <div className="grid w-full max-w-80 gap-3">
      <SearchInput
        aria-label="Search notes"
        value={query}
        onValueChange={setQuery}
        clearLabel="Clear note search"
      />
      <span>Recent searches</span>
      <div className="flex flex-wrap gap-2">
        {["Invoices", "Travel"].map((term) => (
          <Button key={term} variant="secondary" onClick={() => setQuery(term)}>
            {term}
          </Button>
        ))}
      </div>
    </div>
  );
}
