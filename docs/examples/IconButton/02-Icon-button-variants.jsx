import React from "react";
import { Search, Settings, Info, X } from "lucide-react";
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
      <IconButton variant="settings" aria-label="Settings">
        <Settings size={15} aria-hidden />
      </IconButton>
      <IconButton variant="info" aria-label="More information">
        <Info size={11} aria-hidden />
      </IconButton>
      <IconButton variant="clear" aria-label="Clear">
        <X size={12} aria-hidden />
      </IconButton>
    </div>
  );
}
