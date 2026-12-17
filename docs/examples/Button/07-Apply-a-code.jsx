import React, { useState } from "react";
import { Button, Input } from "../../../src/index.tsx";

export default function Example() {
  const [code, setCode] = useState("");
  const [applied, setApplied] = useState("");
  return (
    <form
      className="grid w-full max-w-sm gap-2"
      onSubmit={(event) => {
        event.preventDefault();
        setApplied(code.trim());
      }}
    >
      <div className="flex flex-wrap items-center gap-2">
        <Input
          aria-label="Referrer code"
          placeholder="Enter referrer code"
          variant="code"
          className="min-w-0 flex-1 basis-36"
          value={code}
          onChange={(event) => setCode(event.target.value.toUpperCase())}
          spellCheck={false}
          autoComplete="one-time-code"
          required
        />
        <Button
          type="submit"
          disabled={!code.trim() || applied === code.trim()}
        >
          Apply code
        </Button>
      </div>
      <output className="wrap-anywhere text-sm text-sh-muted">
        {applied && "Applied code: " + applied}
      </output>
    </form>
  );
}
