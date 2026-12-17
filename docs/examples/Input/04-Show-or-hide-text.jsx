import React, { useId, useState } from "react";
import { Button, Input } from "../../../src/index.tsx";

export default function Example() {
  const [visible, setVisible] = useState(false);
  const id = useId();
  return (
    <div className="grid w-full max-w-80 gap-2">
      <label htmlFor={id}>API key</label>
      <div className="flex gap-2">
        <Input
          id={id}
          type={visible ? "text" : "password"}
          variant="code"
          defaultValue="example-key-1234"
          autoComplete="off"
        />
        <Button
          variant="secondary"
          aria-controls={id}
          onClick={() => setVisible(!visible)}
        >
          {visible ? "Hide" : "Show"}
        </Button>
      </div>
    </div>
  );
}
