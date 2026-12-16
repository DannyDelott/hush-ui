import React, { useState } from "react";
import { Button, Theme } from "../../src/index.tsx";

export default function Example() {
  const [light, setLight] = useState(false);
  return (
    <Theme
      mode={light ? "light" : "dark"}
      className="rounded-3xl border border-[var(--sh-edge)] p-6"
    >
      <Button onClick={() => setLight(!light)}>
        Use {light ? "dark" : "light"} theme
      </Button>
    </Theme>
  );
}
