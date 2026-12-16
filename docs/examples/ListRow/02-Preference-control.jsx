import React, { useState } from "react";
import { ListRow, Theme, ThemeSwitch } from "../../../src/index.tsx";

export default function Example() {
  const [mode, setMode] = useState("dark");
  return (
    <Theme className="w-full max-w-80 rounded-2xl px-5" mode={mode}>
      <ListRow
        description={mode === "dark" ? "Dark" : "Light"}
        trailing={<ThemeSwitch mode={mode} onModeChange={setMode} />}
      >
        Appearance
      </ListRow>
    </Theme>
  );
}
