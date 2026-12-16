import React from "react";
import { Search } from "lucide-react";
import { IconButton } from "../../../src/index.tsx";

export default function Example() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      {["primary", "secondary", "ghost"].map((variant) => (
        <IconButton
          key={variant}
          variant={variant}
          aria-label={`Search (${variant})`}
        >
          <Search aria-hidden="true" size={16} />
        </IconButton>
      ))}
    </div>
  );
}
