import React, { useState } from "react";
import { Switch, Theme } from "../../../src/index.tsx";

export default function Example() {
  const [dark, setDark] = useState(false);
  return (
    <Theme
      mode={dark ? "dark" : "light"}
      className="w-full max-w-80 rounded-2xl p-4"
    >
      <div className="flex items-center justify-between gap-2 text-sm font-medium">
        Appearance
        <Switch
          checked={dark}
          onChange={(event) => setDark(event.target.checked)}
        >
          <span className="sr-only">Dark mode</span>
        </Switch>
      </div>
    </Theme>
  );
}
