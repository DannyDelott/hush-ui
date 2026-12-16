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
        The service did not confirm the result. Check the activity log before
        you try again.
      </Toast>
      {details && <p>The last update came before the connection closed.</p>}
    </div>
  );
}
