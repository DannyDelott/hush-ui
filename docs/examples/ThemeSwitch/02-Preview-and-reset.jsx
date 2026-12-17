import React, { useState } from "react";
import { Card, Theme, ThemeSwitch, Button } from "../../../src/index.tsx";

export default function Example() {
  const [mode, setMode] = useState("dark");
  return (
    <Theme mode={mode} className="contents">
      <Card className="flex w-full max-w-96 flex-wrap items-center justify-end gap-2">
        <ThemeSwitch mode={mode} onModeChange={setMode} />
        <Button
          size="md"
          variant="secondary"
          disabled={mode === "dark"}
          onClick={() => setMode("dark")}
        >
          Reset
        </Button>
      </Card>
    </Theme>
  );
}
