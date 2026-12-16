import React from "react";
import { Popover } from "../../src/index.tsx";
export default function Example() {
  return (
    <Popover trigger="View breakdown">
      <div className="flex justify-between gap-3">
        <span>Subtotal</span>
        <strong>$24.00</strong>
      </div>
      <div className="flex justify-between gap-3">
        <span>Fee</span>
        <strong>$0.12</strong>
      </div>
    </Popover>
  );
}
