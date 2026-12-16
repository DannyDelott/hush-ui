import React, { useState } from "react";
import { Button, Card, Input } from "../../../src/index.tsx";

export default function Example() {
  const [name, setName] = useState("Main account");
  const [draft, setDraft] = useState(name);
  return (
    <Card className="w-full max-w-sm">
      <form
        className="grid gap-4"
        onSubmit={(event) => {
          event.preventDefault();
          setName(draft.trim());
          setDraft(draft.trim());
        }}
      >
        <label className="grid gap-2">
          Account name
          <Input
            required
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
          />
        </label>
        <Button type="submit" disabled={!draft.trim() || name === draft.trim()}>
          {name === draft.trim() ? "Saved" : "Save name"}
        </Button>
      </form>
    </Card>
  );
}
