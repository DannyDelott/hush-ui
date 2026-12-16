import React, { useState } from "react";
import { Button, Card, Input } from "../../../src/index.tsx";

export default function Example() {
  const [name, setName] = useState("Main account");
  const [draft, setDraft] = useState(name);
  const changed = name !== draft.trim();
  return (
    <form
      className="w-full max-w-sm"
      onSubmit={(event) => {
        event.preventDefault();
        if (!draft.trim()) return;
        setName(draft.trim());
        setDraft(draft.trim());
      }}
      onReset={() => setDraft(name)}
    >
      <Card>
        <Card.Header>
          <Card.Title level={3}>Edit account</Card.Title>
        </Card.Header>
        <Card.Body>
          <label className="grid gap-2">
            Account name
            <Input
              required
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
            />
          </label>
        </Card.Body>
        <Card.Footer>
          <Card.Actions>
            <Button type="reset" variant="ghost" disabled={draft === name}>
              Cancel
            </Button>
            <Button type="submit" disabled={!draft.trim() || !changed}>
              {changed ? "Save name" : "Saved"}
            </Button>
          </Card.Actions>
        </Card.Footer>
      </Card>
    </form>
  );
}
