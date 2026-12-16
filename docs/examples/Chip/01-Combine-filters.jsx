import React, { useState } from "react";
import { Chip } from "../../../src/index.tsx";

export default function Example() {
  const [selected, setSelected] = useState(["Photos"]);
  return (
    <div className="flex flex-wrap gap-2">
      {["Photos", "Videos", "Audio"].map((item) => (
        <Chip
          key={item}
          pressed={selected.includes(item)}
          onPressedChange={(pressed) =>
            setSelected(
              pressed
                ? [...selected, item]
                : selected.filter((value) => value !== item),
            )
          }
        >
          {item}
        </Chip>
      ))}
    </div>
  );
}
