import React, { useState } from "react";
import { TimeAgo, Button } from "../../../src/index.tsx";

export default function Example() {
  const [saved, setSaved] = useState(() => new Date());
  return (
    <div className="grid justify-items-center gap-3">
      <span>
        Saved <TimeAgo date={saved} />
      </span>
      <Button onClick={() => setSaved(new Date())}>Save again</Button>
    </div>
  );
}
