import React, { useState } from "react";
import { Button, Dialog, Input } from "../../../src/index.tsx";

export default function Example() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("Main account");
  return (
    <div className="grid justify-items-center gap-2">
      <Button onClick={() => setOpen(true)}>Edit {name}</Button>
      <span className="text-center text-sm text-[var(--sh-muted)]">
        Below 800px, this opens as a full-screen dialog.
      </span>
      <Dialog
        title="Edit account"
        variant="fullscreen"
        open={open}
        onOpenChange={setOpen}
      >
        {open && (
          <form
            className="mx-auto grid max-w-sm gap-5"
            onSubmit={(event) => {
              event.preventDefault();
              setName(new FormData(event.currentTarget).get("name"));
              setOpen(false);
            }}
          >
            <label className="grid gap-2">
              Name
              <Input name="name" defaultValue={name} required maxLength={20} />
            </label>
            <Button type="submit">Save</Button>
          </form>
        )}
      </Dialog>
    </div>
  );
}
