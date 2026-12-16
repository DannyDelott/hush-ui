import React from "react";
import { Plus } from "lucide-react";
import { IconButton } from "../../../src/index.tsx";

export default function Example() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      {["sm", "md", "lg", "xl"].map((size) => (
        <IconButton key={size} size={size} aria-label={`Add (${size})`}>
          <Plus aria-hidden="true" size={16} />
        </IconButton>
      ))}
    </div>
  );
}
