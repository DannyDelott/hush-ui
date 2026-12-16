import React, { useState } from "react";
import { Countdown } from "../../src/index.tsx";

export default function Example() {
  const [deadline] = useState(() => Date.now() + 5 * 60_000);
  return <Countdown until={deadline} />;
}
