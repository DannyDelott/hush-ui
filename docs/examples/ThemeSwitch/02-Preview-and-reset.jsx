import React, { useState } from "react";
import { Theme, ThemeSwitch, Button } from "../../../src/index.tsx";

export default function Example() {
  const [mode, setMode] = useState("dark");
  return (
    <Theme mode={mode} className="w-full max-w-96 rounded-3xl px-4">
      <div className="flex min-h-16 flex-wrap items-center justify-end gap-2">
        <ThemeSwitch mode={mode} onModeChange={setMode} />
        <Button
          size="md"
          variant="secondary"
          disabled={mode === "dark"}
          onClick={() => setMode("dark")}
        >
          Reset
        </Button>
      </div>
    </Theme>
  );
}
