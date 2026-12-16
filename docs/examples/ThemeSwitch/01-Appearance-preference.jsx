import React, { useState } from "react";
import { Theme, ThemeSwitch, ListRow } from "../../../src/index.tsx";

export default function Example() {
  const [mode, setMode] = useState("light");
  return (
    <Theme mode={mode} className="w-full max-w-80 rounded-3xl px-4">
      <ListRow
        description={mode === "dark" ? "Dark mode" : "Light mode"}
        trailing={<ThemeSwitch mode={mode} onModeChange={setMode} />}
      >
        Appearance
      </ListRow>
    </Theme>
  );
}
