import React, { useState } from "react";
import { Button, Toast } from "../../../src/index.tsx";

const messages = [
  { text: "Export in progress", tone: "progress" },
  { text: "Review the document before you publish.", tone: "warning" },
  { text: "Report ready", tone: "success" },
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
