import React from "react";
import { Checkbox } from "../../../src/index.tsx";

export default function Example() {
  return (
    <fieldset className="grid">
      <legend>Send reminders by</legend>
      <Checkbox name="channel" value="email" defaultChecked>
        Email
      </Checkbox>
      <Checkbox name="channel" value="text">
        Text message
      </Checkbox>
      <Checkbox name="channel" value="phone" disabled>
        Phone call
      </Checkbox>
    </fieldset>
  );
}
