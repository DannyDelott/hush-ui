import React, { useState } from "react";
import { Field, Button } from "../../../src/index.tsx";

export default function Example() {
  const [name, setName] = useState("");
  return (
    <div className="w-full max-w-80">
      <Field
        label="Folder name"
        value={name}
        onChange={(event) => setName(event.target.value)}
        trailing={
          <Button size="sm" onClick={() => setName("Archive")}>
            Use Archive
          </Button>
        }
      />
    </div>
  );
}
