import React from "react";
import { Checkbox } from "../../../src/index.tsx";

export default function Example() {
  return (
    <fieldset className="grid">
      <legend>Wallet Notifications</legend>
      <Checkbox name="notice" value="transfer" defaultChecked>
        Transfer confirmations
      </Checkbox>
      <Checkbox name="notice" value="claim">
        Claim reminders
      </Checkbox>
      <Checkbox name="notice" value="price" disabled>
        Price alerts
      </Checkbox>
    </fieldset>
  );
}
