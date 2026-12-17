import React, { useState } from "react";
import { SearchInput } from "../../../src/index.tsx";

export default function Example() {
  const [query, setQuery] = useState("");
  return (
    <div className="w-full sm:w-[240px] *:h-11 *:rounded-[20px] [&>div>svg]:size-[18px]">
      <SearchInput
        aria-label="Search liquidity pools"
        placeholder="Search Markets"
        className="text-sm leading-5"
        value={query}
        onValueChange={setQuery}
      />
    </div>
  );
}
