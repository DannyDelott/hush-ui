import React, { useState } from "react";
import { Button, Input } from "../../../src/index.tsx";

export default function Example() {
  const [name, setName] = useState("");
  return (
    <form
      className="grid w-full max-w-xs gap-3"
      onReset={() => setName("")}
      onSubmit={(event) => {
        event.preventDefault();
        setName(new FormData(event.currentTarget).get("name"));
      }}
    >
      <label className="grid gap-2 text-sm">
        Account name
        <Input name="name" required placeholder="Main account" />
      </label>
      <div className="flex justify-end gap-2">
        <Button type="reset" variant="ghost">
          Reset
        </Button>
        <Button type="submit">Apply</Button>
      </div>
      <output className="wrap-anywhere text-sm">
        {name && "Account: " + name}
      </output>
    </form>
  );
}
