import React from "react";
import { Button } from "../../../src/index.tsx";

export default function Example() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="accent">Accent</Button>
      <Button variant="danger">Danger</Button>
    </div>
  );
}
