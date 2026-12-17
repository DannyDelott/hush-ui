import React, { useEffect, useState } from "react";
import { Card, Theme, ThemeSwitch, Checkbox } from "../../../src/index.tsx";

export default function Example() {
  const [system, setSystem] = useState("light");
  const [override, setOverride] = useState(null);
  useEffect(() => {
    const query = window.matchMedia("(prefers-color-scheme: dark)");
    const sync = () => setSystem(query.matches ? "dark" : "light");
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);
  const mode = override ?? system;
  return (
    <Theme mode={mode} className="contents">
      <Card className="grid justify-items-center gap-2">
        <ThemeSwitch mode={mode} onModeChange={setOverride} />
        <Checkbox
          checked={override === null}
          onChange={(event) => setOverride(event.target.checked ? null : mode)}
        >
          Use system theme
        </Checkbox>
      </Card>
    </Theme>
  );
}
