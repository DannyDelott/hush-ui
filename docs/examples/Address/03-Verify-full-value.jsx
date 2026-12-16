import React, { useState } from "react";
import { Address, Checkbox } from "../../../src/index.tsx";

export default function Example() {
  const [full, setFull] = useState(false);
  const address = "0x1234567890abcdef1234567890abcdef12345678";
  return (
    <div className="grid w-full max-w-80 justify-items-center gap-3">
      <Address value={address} head={full ? address.length : 6} />
      <Checkbox
        checked={full}
        onChange={(event) => setFull(event.target.checked)}
      >
        Show full address
      </Checkbox>
    </div>
  );
}
