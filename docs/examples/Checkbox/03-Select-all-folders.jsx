import React, { useState } from "react";
import { Checkbox } from "../../../src/index.tsx";

export default function Example() {
  const folders = ["Inbox", "Archive"];
  const [selected, setSelected] = useState([]);
  return (
    <div className="grid">
      <Checkbox
        checked={selected.length === folders.length}
        onChange={(event) => setSelected(event.target.checked ? folders : [])}
      >
        All folders
      </Checkbox>
      <div className="grid pl-5">
        {folders.map((folder) => (
          <Checkbox
            key={folder}
            checked={selected.includes(folder)}
            onChange={(event) =>
              setSelected(
                event.target.checked
                  ? [...selected, folder]
                  : selected.filter((item) => item !== folder),
              )
            }
          >
            {folder}
          </Checkbox>
        ))}
      </div>
    </div>
  );
}
