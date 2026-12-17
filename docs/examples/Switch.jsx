import React, { useState } from "react";
import { Card, Switch, Theme } from "../../src/index.tsx";

export default function Example() {
  const [dark, setDark] = useState(true);
  return (
    <Theme mode={dark ? "dark" : "light"} className="contents">
      <Card>
        <Switch
          checked={dark}
          onChange={(event) => setDark(event.target.checked)}
        >
          Dark mode
        </Switch>
      </Card>
    </Theme>
  );
}
