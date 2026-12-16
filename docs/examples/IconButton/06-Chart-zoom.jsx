import React, { useState } from "react";
import { LocateFixed, ZoomIn, ZoomOut } from "lucide-react";
import { IconButton } from "../../../src/index.tsx";

export default function Example() {
  const [zoom, setZoom] = useState(100);
  return (
    <div className="grid justify-items-center gap-2">
      <div
        role="group"
        aria-label="Chart zoom"
        className="flex gap-0.5 rounded-full border border-sh-edge bg-sh-track p-0.5"
      >
        <IconButton
          variant="secondary"
          aria-label="Zoom out"
          disabled={zoom === 50}
          onClick={() => setZoom(zoom - 25)}
        >
          <ZoomOut size={15} aria-hidden="true" />
        </IconButton>
        <IconButton
          variant="secondary"
          aria-label="Reset zoom"
          onClick={() => setZoom(100)}
        >
          <LocateFixed size={15} aria-hidden="true" />
        </IconButton>
        <IconButton
          variant="secondary"
          aria-label="Zoom in"
          disabled={zoom === 200}
          onClick={() => setZoom(zoom + 25)}
        >
          <ZoomIn size={15} aria-hidden="true" />
        </IconButton>
      </div>
      <output className="text-sm text-sh-muted tabular-nums">{zoom}%</output>
    </div>
  );
}
