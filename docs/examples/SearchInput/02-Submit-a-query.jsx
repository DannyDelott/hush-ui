import React, { useState } from "react";
import { SearchInput, Button } from "../../../src/index.tsx";

export default function Example() {
  const [query, setQuery] = useState("1234");
  const [term, setTerm] = useState("");
  return (
    <form
      className="grid w-full sm:w-[240px] gap-3"
      onSubmit={(event) => {
        event.preventDefault();
        setTerm(query.trim());
      }}
    >
      <SearchInput
        aria-label="Search positions"
        placeholder="Search Position"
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
