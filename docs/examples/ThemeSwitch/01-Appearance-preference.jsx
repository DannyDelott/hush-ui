import React, { useState } from "react";
import { Theme, ThemeSwitch } from "../../../src/index.tsx";

export default function Example() {
  const [mode, setMode] = useState("light");
  return (
    <Theme mode={mode} className="w-full max-w-80 rounded-3xl p-4">
      <div className="flex min-h-11 items-center justify-between gap-3 text-sm font-medium">
        Appearance
        <ThemeSwitch size="sm" mode={mode} onModeChange={setMode} />
      </div>
    </Theme>
  );
}
