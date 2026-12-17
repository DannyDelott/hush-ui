import React, { useState } from "react";
import { Button, RadioGroup } from "../../../src/index.tsx";

export default function Example() {
  const [range, setRange] = useState("Full Range");
  const [saved, setSaved] = useState("");
  return (
    <form
      className="grid w-full max-w-96 gap-3"
      onSubmit={(event) => {
        event.preventDefault();
        setSaved(new FormData(event.currentTarget).get("range"));
      }}
    >
      <RadioGroup
        fullWidth
        label="Price range"
        name="range"
        value={range}
        onChange={setRange}
        options={["Full Range", "Custom"].map((value) => ({
          value,
          label: value,
        }))}
      />
      <Button type="submit" disabled={range === saved}>
        Save range
      </Button>
      <output className="text-sm text-sh-muted">
        {saved && "Saved range: " + saved}
      </output>
    </form>
  );
}
