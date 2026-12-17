import React from "react";
import { Checkbox } from "../../../src/index.tsx";

export default function Example() {
  return (
    <fieldset className="grid">
      <legend>Wallet Notifications</legend>
      <Checkbox align="center" name="notice" value="transfer" defaultChecked>
        Transfer confirmations
      </Checkbox>
      <Checkbox align="center" name="notice" value="claim">
        Claim reminders
      </Checkbox>
      <Checkbox align="center" name="notice" value="price" disabled>
        Price alerts
      </Checkbox>
    </fieldset>
  );
}
