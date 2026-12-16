import React, { useState } from "react";
import { Button, Toast } from "../../../src/index.tsx";

const messages = [
  { text: "Swapping ETH → USDCx", tone: "progress" },
  { text: "Approve transaction in your wallet", tone: "warning" },
  { text: "Received 25 USDCx", tone: "success" },
];

export default function Example() {
  const [queue, setQueue] = useState(messages);
  return queue.length ? (
    <Toast.Stack>
      {queue.map(({ text, tone }) => (
        <Toast
          key={text}
          tone={tone}
          onDismiss={() =>
            setQueue((current) => current.filter((item) => item.text !== text))
          }
        >
          {text}
        </Toast>
      ))}
    </Toast.Stack>
  ) : (
    <Button onClick={() => setQueue(messages)}>Restore messages</Button>
  );
}
