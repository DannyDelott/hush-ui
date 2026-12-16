import React, { useState } from "react";
import { Button, Toast } from "../../../src/index.tsx";

export default function Example() {
  const [show, setShow] = useState(true);
  const [details, setDetails] = useState(false);
  if (!show) return <Button onClick={() => setShow(true)}>Show notice</Button>;
  return (
    <div className="grid w-full gap-3">
      <Toast
        tone="warning"
        details={
          <button
            type="button"
            aria-expanded={details}
            onClick={() => setDetails(!details)}
          >
            Details
          </button>
        }
        onDismiss={() => {
          setShow(false);
          setDetails(false);
        }}
      >
        Transfer status unknown. Check your wallet activity before you try
        again.
      </Toast>
      {details && (
        <p>The last update came before the network confirmed the transfer.</p>
      )}
    </div>
  );
}
