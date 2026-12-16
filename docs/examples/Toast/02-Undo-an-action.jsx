import React, { useState } from "react";
import { Button, Toast } from "../../../src/index.tsx";

export default function Example() {
  const [archived, setArchived] = useState(false);
  return archived ? (
    <Toast
      action={
        <button type="button" onClick={() => setArchived(false)}>
          Undo
        </button>
      }
    >
      Note archived
    </Toast>
  ) : (
    <Button onClick={() => setArchived(true)}>Archive note</Button>
  );
}
