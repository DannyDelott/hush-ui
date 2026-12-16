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
            {review ? "Hide" : "View"}
          </button>
        }
        onDismiss={() => {
          setReview(false);
          setShow(false);
        }}
      >
        A reward is ready to claim
      </Toast>
      {review && <p>Available reward: 25 points</p>}
    </div>
  );
}
