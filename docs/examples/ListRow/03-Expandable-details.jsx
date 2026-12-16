import React, { useState } from "react";
import { ListRow, Button } from "../../../src/index.tsx";

export default function Example() {
  const [open, setOpen] = useState(false);
  return (
    <div className="w-full max-w-80">
      <ListRow
        description={open ? "PNG image, 1280 × 720" : "PNG image"}
        trailing={
          <Button
            size="sm"
            variant="secondary"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? "Hide" : "Details"}
          </Button>
        }
      >
        Cover
      </ListRow>
    </div>
  );
}
