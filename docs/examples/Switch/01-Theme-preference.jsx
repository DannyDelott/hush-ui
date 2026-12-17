import React, { useState } from "react";
import { Text, Card, Switch, Theme } from "../../../src/index.tsx";

export default function Example() {
  const [dark, setDark] = useState(false);
  return (
    <Theme mode={dark ? "dark" : "light"} className="contents">
      <Card className="flex w-full max-w-80 items-center justify-between gap-2">
        <Text variant="label">Appearance</Text>
        <Switch
          checked={dark}
          onChange={(event) => setDark(event.target.checked)}
        >
          <span className="sr-only">Dark mode</span>
        </Switch>
      </Card>
    </Theme>
  );
}
