import React, { useState } from "react";
import { Switch } from "../../../src/index.tsx";

export default function Example() {
  const [alerts, setAlerts] = useState(false);
  return (
    <div className="grid gap-3">
      <Switch
        checked={alerts}
        onChange={(event) => setAlerts(event.target.checked)}
      >
        Alerts
      </Switch>
      <Switch disabled={!alerts}>Play sound</Switch>
    </div>
  );
}
