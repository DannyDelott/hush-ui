import React, { useState } from "react";
import { Text, Card, Theme, ThemeSwitch } from "../../../src/index.tsx";

export default function Example() {
  const [mode, setMode] = useState("light");
  return (
    <Theme mode={mode} className="contents">
      <Card className="flex w-full max-w-80 items-center justify-between gap-3">
        <Text variant="label">Appearance</Text>
        <ThemeSwitch size="sm" mode={mode} onModeChange={setMode} />
      </Card>
    </Theme>
  );
}
