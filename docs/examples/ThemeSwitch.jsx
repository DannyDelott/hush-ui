import React, { useState } from "react";
import { Theme, ThemeSwitch } from "../../src/index.tsx";

export default function Example() {
  const [mode, setMode] = useState("dark");
  return (
    <Theme mode={mode} className="rounded-full">
      <ThemeSwitch mode={mode} onModeChange={setMode} />
    </Theme>
  );
}
