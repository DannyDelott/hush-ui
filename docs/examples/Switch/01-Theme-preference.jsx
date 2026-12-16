import React, { useState } from "react";
import { Switch, Theme } from "../../../src/index.tsx";

export default function Example() {
  const [light, setLight] = useState(false);
  return (
    <Theme mode={light ? "light" : "dark"} className="rounded-3xl p-4">
      <Switch
        checked={light}
        onChange={(event) => setLight(event.target.checked)}
      >
        Light mode
      </Switch>
    </Theme>
  );
}
