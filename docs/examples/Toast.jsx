import React, { useState } from "react";
import { Toast, Button } from "../../src/index.tsx";
export default function Example() {
  const [show, setShow] = useState(true);
  return show ? (
    <Toast tone="success" onDismiss={() => setShow(false)}>
      Received 25 USDCx
    </Toast>
  ) : (
    <Button onClick={() => setShow(true)}>Show message</Button>
  );
}
