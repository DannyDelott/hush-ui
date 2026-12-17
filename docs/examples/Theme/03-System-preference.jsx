import React, { useEffect, useState } from "react";
import { Text, Card, Theme } from "../../../src/index.tsx";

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
    <Theme mode={dark ? "dark" : "light"} className="contents">
      <Card>
        <Text muted>System preference</Text>
        <Card.Title aria-live="polite">
          {dark ? "Dark" : "Light"} mode
        </Card.Title>
      </Card>
    </Theme>
  );
}
