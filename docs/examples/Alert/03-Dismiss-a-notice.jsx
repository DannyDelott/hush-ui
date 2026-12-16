import React, { useState } from "react";
import { Alert, IconButton, Button } from "../../../src/index.tsx";
export default function Example() {
  const [visible, setVisible] = useState(true);
  return visible ? (
    <Alert
      action={
        <IconButton
          aria-label="Dismiss notice"
          variant="ghost"
          onClick={() => setVisible(false)}
        >
          ×
        </IconButton>
      }
    >
      Use Tab to move between controls.
    </Alert>
  ) : (
    <Button variant="secondary" onClick={() => setVisible(true)}>
      Show tip
    </Button>
  );
}
