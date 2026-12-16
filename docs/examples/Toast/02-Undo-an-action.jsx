import React, { useState } from "react";
import { Button, Toast } from "../../../src/index.tsx";

export default function Example() {
  const [hidden, setHidden] = useState(false);
  return hidden ? (
    <Toast
      action={
        <button type="button" onClick={() => setHidden(false)}>
          Undo
        </button>
      }
    >
      Balance hidden
    </Toast>
  ) : (
    <Button onClick={() => setHidden(true)}>Hide balance</Button>
  );
}
