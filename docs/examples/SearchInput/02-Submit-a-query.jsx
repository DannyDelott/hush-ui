import React, { useState } from "react";
import { SearchInput, Button } from "../../../src/index.tsx";

export default function Example() {
  const [query, setQuery] = useState("Annual report");
  const [term, setTerm] = useState("");
  return (
    <form
      className="grid w-full max-w-80 gap-3"
      onSubmit={(event) => {
        event.preventDefault();
        setTerm(query.trim());
      }}
    >
      <SearchInput
        aria-label="Search documents"
        value={query}
        onValueChange={setQuery}
      />
      <Button type="submit" disabled={!query.trim()}>
        Search
      </Button>
      {term && <output>Last search: {term}</output>}
    </form>
  );
}
