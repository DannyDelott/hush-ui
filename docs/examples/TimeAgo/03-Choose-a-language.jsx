import React, { useState } from "react";
import { TimeAgo, Select } from "../../../src/index.tsx";

export default function Example() {
  const [locale, setLocale] = useState("es");
  const [date] = useState(() => Date.now() - 35 * 60_000);
  return (
    <div className="grid w-full max-w-64 gap-3">
      <label>
        Language
        <Select
          value={locale}
          onChange={(event) => setLocale(event.target.value)}
        >
          <option value="es">Spanish</option>
          <option value="fr">French</option>
          <option value="en">English</option>
        </Select>
      </label>
      <span lang={locale}>
        <TimeAgo date={date} locale={locale} />
      </span>
    </div>
  );
}
