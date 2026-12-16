import React, { useState } from "react";
import { Chip } from "../../src/index.tsx";

export default function Example() {
  const [pressed, setPressed] = useState(false);
  return (
    <Chip pressed={pressed} onPressedChange={setPressed}>
      Favorites
    </Chip>
  );
}
