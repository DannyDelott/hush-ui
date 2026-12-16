import React, { useState } from "react";
import { NonIdealState, Button, Input } from "../../../src/index.tsx";
export default function Example() {
  const [query, setQuery] = useState("Gold");
  const results = ["Bitcoin", "Ethereum"].filter((name) =>
    name.toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <div className="grid w-full max-w-xs gap-2">
      <Input
        type="search"
        aria-label="Search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      {results.length ? (
        <output>{results.join(", ")}</output>
      ) : (
        <NonIdealState
          variant="compact"
          title="No matches"
          action={
            <Button size="md" onClick={() => setQuery("")}>
              Clear search
            </Button>
          }
          description="Try another name."
        />
      )}
    </div>
  );
}
