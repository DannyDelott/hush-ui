import React, { useEffect, useState } from "react";
import { Button } from "../src/index.tsx";

export const revision = import.meta.env.VITE_DOCS_COMMIT;

export default function DocsUpdate() {
  const [latest, setLatest] = useState(null);
  useEffect(() => {
    if (!revision) return;
    const controller = new AbortController();
    async function check() {
      if (document.hidden) return;
      try {
        const response = await fetch("./revision.txt?t=" + Date.now(), {
          cache: "no-store",
          signal: controller.signal,
        });
        if (!response.ok) return;
        const sha = (await response.text()).trim();
        if (/^[a-f0-9]{40}$/.test(sha)) setLatest(sha);
      } catch {
        return;
      }
    }
    const timer = window.setInterval(check, 300000);
    document.addEventListener("visibilitychange", check);
    return () => {
      controller.abort();
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", check);
    };
  }, []);

  if (!latest || latest === revision) return null;
  const url = new URL(location.href);
  url.searchParams.set("v", latest.slice(0, 8));
  return (
    <div
      role="status"
      className="fixed right-4 bottom-4 z-10 flex max-w-[calc(100%-2rem)] items-center gap-3 rounded-2xl border border-sh-tint bg-sh-panel p-3 text-sm text-sh-strong shadow-lg"
    >
      New docs available
      <Button size="sm" onClick={() => location.replace(url)}>
        Refresh
      </Button>
    </div>
  );
}
