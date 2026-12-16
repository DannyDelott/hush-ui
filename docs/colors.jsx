import React, { useLayoutEffect, useRef, useState } from "react";
import { Theme } from "../src/index.tsx";
import { Copy, Check } from "lucide-react";

const palette = {
  Surfaces: [
    ["canvas", "Page background", "bg-sh-canvas"],
    ["panel", "Cards and tables", "bg-sh-panel"],
    ["fill", "Inputs and buttons", "bg-sh-fill"],
    ["track", "Selection tracks", "bg-sh-track"],
    ["hover", "Hover surface", "bg-sh-hover"],
    ["focus", "Focused field", "bg-sh-focus"],
  ],
  Content: [
    ["text", "Body text", "bg-sh-text"],
    ["strong", "Headings and values", "bg-sh-strong"],
    ["label", "Labels", "bg-sh-label"],
    ["action", "Secondary actions", "bg-sh-action"],
    ["muted", "Supporting text", "bg-sh-muted"],
  ],
  Actions: [
    ["primary", "Primary button", "bg-sh-primary"],
    ["on-primary", "Text on primary", "bg-sh-on-primary"],
    ["primary-hover", "Primary hover", "bg-sh-primary-hover"],
  ],
  Status: [
    ["success", "Success or gain", "bg-sh-success"],
    ["warning", "Warning", "bg-sh-warning"],
    ["error", "Error or loss", "bg-sh-error"],
    ["danger-text", "Destructive action", "bg-sh-danger-text"],
  ],
  "Lines and overlays": [
    ["edge", "Subtle borders", "bg-sh-edge"],
    ["line", "Dividers", "bg-sh-line"],
    ["field-line", "Field border", "bg-sh-field-line"],
    ["ring", "Focus ring", "bg-sh-ring"],
    ["tint", "Selection overlay", "bg-sh-tint"],
  ],
};
function Swatch({ name, background, mode }) {
  const node = useRef(null);
  const [value, setValue] = useState("");
  const [status, setStatus] = useState("");
  const token = "--sh-" + name;
  useLayoutEffect(() => {
    setValue(getComputedStyle(node.current).getPropertyValue(token).trim());
  }, [token, mode]);
  React.useEffect(() => {
    if (!status) return;
    const timeout = setTimeout(() => setStatus(""), 1600);
    return () => clearTimeout(timeout);
  }, [status]);
  return (
    <Theme
      mode={mode}
      className="min-w-0 rounded-2xl border border-sh-edge p-2"
    >
      <button
        ref={node}
        title={"Copy " + token}
        aria-label={"Copy " + mode + " " + token}
        className="block w-full cursor-pointer rounded-lg text-left focus-visible:outline-2 focus-visible:outline-sh-ring"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(token);
            setStatus("Copied");
          } catch {
            setStatus("Copy failed");
          }
        }}
      >
        <span
          className={
            "block h-14 rounded-lg border border-sh-edge " + background
          }
        />
        <span className="flex items-center justify-between gap-1 px-1 pt-2 pb-0.5">
          <code className="text-xs wrap-anywhere" aria-live="polite">
            {status || value}
          </code>
          {status === "Copied" ? (
            <Check size={14} />
          ) : (
            <Copy className="shrink-0 text-sh-muted" size={14} />
          )}
        </span>
      </button>
    </Theme>
  );
}
export function Colors() {
  return (
    <>
      <h1>Colors</h1>
      <p className="lead">
        Use the same names in both themes. Select a swatch to copy its CSS
        variable.
      </p>
      <div className="jump-links">
        {Object.keys(palette).map((group) => (
          <a
            key={group}
            href={"#Colors/" + group.toLowerCase().replaceAll(" ", "-")}
          >
            {group}
          </a>
        ))}
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {["dark", "light"].map((mode) => (
          <Theme
            key={mode}
            mode={mode}
            className="rounded-3xl border border-sh-edge p-5"
          >
            <div className="mb-4 text-sm font-medium text-sh-muted capitalize">
              {mode} theme
            </div>
            <div className="rounded-2xl border border-sh-edge bg-sh-panel p-5">
              <p className="text-sh-label">Available balance</p>
              <p className="my-2 text-2xl font-medium text-sh-strong">
                $1,284.50
              </p>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-sh-success">+2.4%</span>
                <span className="rounded-full bg-sh-primary px-4 py-2 text-sm font-medium text-sh-on-primary">
                  Primary
                </span>
              </div>
            </div>
          </Theme>
        ))}
      </div>
      <p>
        Use <code>bg-sh-panel</code>, <code>text-sh-strong</code> and{" "}
        <code>border-sh-edge</code> in Tailwind. In CSS, use{" "}
        <code>var(--sh-panel)</code>.
      </p>
      <p>
        Use <code>text-sh-danger-text</code> for destructive actions. The light
        theme uses a darker red so the label stays legible on pale surfaces.
      </p>
      {Object.entries(palette).map(([group, tokens]) => (
        <section key={group}>
          <h2 id={"Colors/" + group.toLowerCase().replaceAll(" ", "-")}>
            {group}
          </h2>
          <div className="grid grid-cols-2 gap-3 text-sm font-medium text-sh-muted min-[620px]:grid-cols-3">
            <span className="hidden min-[620px]:block">Token</span>
            <span>Dark</span>
            <span>Light</span>
          </div>
          {tokens.map(([name, desc, background]) => (
            <div
              key={name}
              className="grid grid-cols-2 items-center gap-3 border-b border-sh-edge py-4 min-[620px]:grid-cols-3"
            >
              <div className="col-span-2 min-[620px]:col-span-1">
                <code className="text-sh-strong">--sh-{name}</code>
                <p className="mt-1 text-sm text-sh-muted">{desc}</p>
              </div>
              {["dark", "light"].map((mode) => (
                <Swatch
                  key={mode}
                  mode={mode}
                  name={name}
                  background={background}
                />
              ))}
            </div>
          ))}
        </section>
      ))}
    </>
  );
}
