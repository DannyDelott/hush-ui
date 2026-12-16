import React, { useState } from "react";
import { Button } from "../../../src/index.tsx";

export default function Example() {
  const [review, setReview] = useState(true);
  return (
    <div className="w-full max-w-sm text-center">
      <Button className="min-h-12 w-full" onClick={() => setReview(!review)}>
        {review ? "Confirm transfer" : "Back to review"}
      </Button>
      <p role="status" className="mt-3 text-sm text-sh-muted">
        {review ? "Confirm in your wallet." : "Waiting for wallet approval."}
      </p>
    </div>
  );
}
