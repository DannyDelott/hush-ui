import React, { useState } from "react";
import { Card, ListRow, Theme, ThemeSwitch } from "../../../src/index.tsx";

export default function Example() {
  const [mode, setMode] = useState("dark");
  return (
    <Theme className="contents" mode={mode}>
      <Card className="w-full max-w-80">
        <ListRow
          description={mode === "dark" ? "Dark" : "Light"}
          trailing={<ThemeSwitch mode={mode} onModeChange={setMode} />}
        >
          Appearance
        </ListRow>
      </Card>
    </Theme>
  );
}
