import React, { useState } from "react";
import { Theme, ThemeSwitch, Button, Card } from "../../../src/index.tsx";

export default function Example() {
  const [mode, setMode] = useState("dark");
  return (
    <Theme mode={mode} className="w-full max-w-80 rounded-3xl">
      <Card className="grid gap-4">
        <span>Preview this card in either theme.</span>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <ThemeSwitch mode={mode} onModeChange={setMode} />
          <Button disabled={mode === "dark"} onClick={() => setMode("dark")}>
            Reset
          </Button>
        </div>
      </Card>
    </Theme>
  );
}
