import React, { useEffect, useState } from "react";
import { Theme } from "../../../src/index.tsx";

export default function Example() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-color-scheme: dark)");
    const update = () => setDark(preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  return (
    <Theme
      mode={dark ? "dark" : "light"}
      className="rounded-3xl border border-[var(--sh-edge)] p-6"
    >
      <div className="text-sm text-[var(--sh-muted)]">System preference</div>
      <div className="mt-1 text-2xl font-medium" aria-live="polite">
        {dark ? "Dark" : "Light"} mode
      </div>
    </Theme>
  );
}
