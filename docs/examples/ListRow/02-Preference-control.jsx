import React, { useState } from "react";
import { ListRow, Switch } from "../../../src/index.tsx";

export default function Example() {
  const [enabled, setEnabled] = useState(false);
  return (
    <div className="w-full max-w-80">
      <ListRow
        description={enabled ? "Every Monday" : "Off"}
        trailing={
          <Switch
            checked={enabled}
            onChange={(event) => setEnabled(event.target.checked)}
          >
            <span className="sr-only">Weekly digest</span>
          </Switch>
        }
      >
        Weekly digest
      </ListRow>
    </div>
  );
}
