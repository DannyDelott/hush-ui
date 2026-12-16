import React, { useId, useState } from "react";
import { Input } from "../../../src/index.tsx";

export default function Example() {
  const [code, setCode] = useState("128");
  const hint = useId();
  const invalid = !/^[0-9]{6}$/.test(code);
  return (
    <div className="grid w-full max-w-80 gap-2">
      <label className="grid gap-2">
        Verification code
        <Input
          inputMode="numeric"
          autoComplete="one-time-code"
          value={code}
          aria-invalid={invalid}
          aria-describedby={hint}
          onChange={(event) => setCode(event.target.value)}
        />
      </label>
      <span
        role="status"
        id={hint}
        className={
          invalid ? "text-[var(--sh-error)]" : "text-[var(--sh-success)]"
        }
      >
        {invalid ? "Enter six digits." : "All six digits entered."}
      </span>
    </div>
  );
}
