import React, { useState } from "react";
import { Switch, Theme } from "../../src/index.tsx";

export default function Example() {
  const [dark, setDark] = useState(true);
  return (
    <Theme mode={dark ? "dark" : "light"} className="rounded-2xl px-4">
      <Switch
        checked={dark}
        onChange={(event) => setDark(event.target.checked)}
      >
        Dark mode
      </Switch>
    </Theme>
  );
}
