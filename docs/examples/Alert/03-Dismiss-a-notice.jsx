import React, { useState } from "react";
import { X } from "lucide-react";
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
          <X size={16} aria-hidden="true" />
        </IconButton>
      }
    >
      Keep your wallet open until you approve the request.
    </Alert>
  ) : (
    <Button variant="secondary" onClick={() => setVisible(true)}>
      Show tip
    </Button>
  );
}
