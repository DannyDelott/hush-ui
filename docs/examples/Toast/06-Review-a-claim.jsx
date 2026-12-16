import React, { useState } from "react";
import { Button, Toast } from "../../../src/index.tsx";

export default function Example() {
  const [show, setShow] = useState(true);
  const [review, setReview] = useState(false);
  if (!show) return <Button onClick={() => setShow(true)}>Show notice</Button>;
  return (
    <div className="grid w-full gap-3">
      <Toast
        action={
          <button
            type="button"
            aria-expanded={review}
            onClick={() => setReview(!review)}
          >
            {review ? "Hide" : "Review"}
          </button>
        }
        onDismiss={() => {
          setReview(false);
          setShow(false);
        }}
      >
        Ready to claim 25 USDCx
      </Toast>
      {review && <p>Swap output: 25 USDCx</p>}
    </div>
  );
}
