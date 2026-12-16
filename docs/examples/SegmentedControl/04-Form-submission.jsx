import React, { useState } from "react";
import { Button, SegmentedControl } from "../../../src/index.tsx";

export default function Example() {
  const [currency, setCurrency] = useState("USD");
  const [saved, setSaved] = useState("");
  return (
    <form
      className="grid justify-items-center gap-3"
      onSubmit={(event) => {
        event.preventDefault();
        setSaved(new FormData(event.currentTarget).get("currency"));
      }}
    >
      <SegmentedControl
        label="Currency"
        name="currency"
        value={currency}
        onChange={setCurrency}
        options={["USD", "EUR", "GBP"].map((value) => ({
          value,
          label: value,
        }))}
      />
      <Button type="submit" disabled={currency === saved}>
        Save currency
      </Button>
      <output className="text-sm text-[var(--sh-muted)]">
        {saved && "Saved currency: " + saved}
      </output>
    </form>
  );
}
