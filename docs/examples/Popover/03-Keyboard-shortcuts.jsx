import React from "react";
import { Popover } from "../../../src/index.tsx";
export default function Example() {
  return (
    <Popover trigger="Keyboard shortcuts">
      <dl className="grid grid-cols-[1fr_auto] gap-3 text-sm">
        <dt>Next control</dt>
        <dd>
          <kbd>Tab</kbd>
        </dd>
        <dt>Activate</dt>
        <dd>
          <kbd>Enter</kbd>
        </dd>
        <dt>Close panel</dt>
        <dd>
          <kbd>Esc</kbd>
        </dd>
      </dl>
    </Popover>
  );
}
