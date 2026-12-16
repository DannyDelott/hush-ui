import React, { useState } from "react";
import { Button } from "../../src/index.tsx";

export default function Example() {
  const [saved, setSaved] = useState(false);
  return (
    <div className="flex flex-wrap gap-2">
      <Button disabled={saved} onClick={() => setSaved(true)}>
        {saved ? "Saved" : "Save changes"}
      </Button>
      <Button
        variant="secondary"
        disabled={!saved}
        onClick={() => setSaved(false)}
      >
        Undo
      </Button>
    </div>
  );
}
