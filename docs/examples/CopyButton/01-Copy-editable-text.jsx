import React, { useState } from "react";
import { CopyButton, Field } from "../../../src/index.tsx";

export default function Example() {
  const [text, setText] = useState("Weekly review");
  return (
    <div className="w-full max-w-80">
      <Field
        label="Note"
        value={text}
        onChange={(event) => setText(event.target.value)}
        trailing={<CopyButton label="Copy note" value={text} />}
      />
    </div>
  );
}
