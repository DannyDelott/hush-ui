import React, { useRef, useState } from "react";
import { Search, X } from "lucide-react";
import { IconButton, Input } from "../../../src/index.tsx";

export default function Example() {
  const [query, setQuery] = useState("Ethereum");
  const field = useRef(null);
  return (
    <div className="relative w-full max-w-xs">
      <Search
        size={12}
        aria-hidden="true"
        className="absolute left-3 top-1/2 -translate-y-1/2 text-sh-muted"
      />
      <Input
        ref={field}
        className="w-full rounded-full pl-8 pr-12"
        aria-label="Search assets"
        placeholder="Search assets"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      <IconButton
        aria-label="Clear search"
        variant="ghost"
        className="absolute right-1 top-1/2 -translate-y-1/2 text-sh-muted transition-opacity duration-200 enabled:hover:border-transparent enabled:hover:bg-transparent disabled:opacity-0 motion-reduce:transition-none"
        onMouseDown={(event) => event.preventDefault()}
        disabled={!query}
        onClick={() => {
          setQuery("");
          field.current.focus();
        }}
      >
        <X aria-hidden="true" size={12} />
      </IconButton>
    </div>
  );
}
