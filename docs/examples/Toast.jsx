import React, { useState } from "react";
import { Toast, Button } from "../../src/index.tsx";
export default function Example() {
  const [show, setShow] = useState(true);
  return show ? (
    <Toast onDismiss={() => setShow(false)}>Preferences saved</Toast>
  ) : (
    <Button onClick={() => setShow(true)}>Show message</Button>
  );
}
