import React, { useState } from "react";
import { Checkbox, Button } from "../../../src/index.tsx";

export default function Example() {
  const [ready, setReady] = useState(false);
  return (
    <div className="grid gap-3">
      <Checkbox
        checked={ready}
        onChange={(event) => setReady(event.target.checked)}
      >
        I reviewed the file
      </Checkbox>
      <Button disabled={!ready} onClick={() => setReady(false)}>
        Reset review
      </Button>
    </div>
  );
}
