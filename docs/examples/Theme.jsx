import React, { useState } from "react";
import { Theme, ThemeSwitch } from "../../src/index.tsx";

export default function Example() {
  const [mode, setMode] = useState("dark");
  return (
    <Theme
      mode={mode}
      className="flex min-h-11 w-full max-w-xs items-center justify-between gap-3 rounded-3xl border border-sh-edge p-4"
    >
      <span className="text-sm font-medium">Appearance</span>
      <ThemeSwitch size="sm" mode={mode} onModeChange={setMode} />
    </Theme>
  );
}
