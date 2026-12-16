import React from "react";
import { ListRow, Badge } from "../../../src/index.tsx";

export default function Example() {
  return (
    <ul className="w-full max-w-80">
      <li>
        <ListRow
          description="Weekly report"
          trailing={<Badge tone="success">Ready</Badge>}
        >
          March
        </ListRow>
      </li>
      <li>
        <ListRow
          description="Weekly report"
          trailing={<Badge tone="warning">Draft</Badge>}
        >
          April
        </ListRow>
      </li>
    </ul>
  );
}
