import React, { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight,
  Search,
  Menu,
  Moon,
  Sun,
  Copy,
  Check,
  BookOpen,
  LayoutGrid,
  ChevronRight,
  ArrowLeft,
  ArrowRight,
  Code,
  Eye,
  X,
  RotateCcw,
  Plus,
  Heart,
  Star,
} from "lucide-react";
import Prism from "prismjs";
import "prismjs/components/prism-jsx";
import "@fontsource-variable/inter";
import {
  Theme,
  Button,
  IconButton,
  AssetButton,
  Input,
  AmountInput,
  SegmentedControl,
  Badge,
  Card,
  Skeleton,
} from "../src/index.tsx";
import "../src/style.css";
import "./docs.css";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import logo from "./shield-mark.svg";
import { entries } from "./catalog.jsx";

const groups = ["Actions", "Inputs", "Display", "Foundations", "Utilities"];
const items = groups.flatMap((g) => entries.filter((e) => e.group === g));
const repo = "https://github.com/DannyDelott/hush-ui";
const label = (name) =>
  name[0].toLowerCase() === name[0]
    ? name
    : name.replace(/([a-z])([A-Z])/g, "$1 $2");
const matches = (entry, q) =>
  [
    entry.name,
    label(entry.name),
    entry.group,
    entry.keywords,
    entry.description,
  ]
    .join(" ")
    .toLowerCase()
    .includes(q.trim().toLowerCase());
const route = () => location.hash.slice(1) || "components";

function CopyButton({ text }) {
  const [status, set] = useState("Copy");
  return (
    <button
      className="tool"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          set("Copied");
        } catch {
          set("Select code to copy");
        }
        setTimeout(() => set("Copy"), 1800);
      }}
    >
      {status === "Copied" ? <Check /> : <Copy />}
      <span aria-live="polite">{status}</span>
    </button>
  );
}
function Source({ text, lang = "jsx" }) {
  return (
    <div className="source">
      <pre tabIndex={0}>
        <code
          dangerouslySetInnerHTML={{
            __html: Prism.highlight(
              text,
              Prism.languages[lang] || Prism.languages.plain,
              lang,
            ),
          }}
        />
      </pre>
    </div>
  );
}
function Block({ text, lang }) {
  return (
    <div className="frame">
      <div className="tools">
        <b>{lang || "JSX"}</b>
        <CopyButton text={text} />
      </div>
      <Source text={text} lang={lang} />
    </div>
  );
}
function Setup() {
  return (
    <>
      <h1>Installation</h1>
      <p className="lead">
        Use Hush UI in a React 18.2 or 19 project with a CSS import.
      </p>
      <h2>Install the package</h2>
      <p>
        Install the tagged release from GitHub. The package includes TypeScript
        declarations and a single stylesheet.
      </p>
      <Block
        lang="shell"
        text="npm install github:DannyDelott/hush-ui#v0.2.0"
      />
      <h2>Set the theme</h2>
      <p>
        Import the styles once. Wrap the controls in a Theme to scope the colors
        to that part of the page.
      </p>
      <Block
        text={
          'import { Theme, Button } from "hush-ui";\nimport "hush-ui/style.css";\n\nexport default function App() {\n  return (\n    <Theme mode="light">\n      <Button onClick={() => alert("Saved")}>Save</Button>\n    </Theme>\n  );\n}'
        }
      />
      <h2>Use your typeface</h2>
      <p>
        Set <code>--sh-font</code> on the parent or theme. Supply your own font
        files. The default stack checks for Innovator Grotesk VF and falls back
        to Arial or sans-serif.
      </p>
      <Block
        lang="css"
        text={'.sh-theme {\n  --sh-font: "Inter", sans-serif;\n}'}
      />
      <p>
        <a href="#components">Browse all components →</a>
      </p>
    </>
  );
}
function Demo({ entry }) {
  const { Example, code } = entry;
  const [show, set] = useState(false);
  const [key, reset] = useState(0);
  return (
    <div className="frame">
      <div className="tools">
        <div>
          {["Preview", "Code"].map((name, i) => (
            <button
              key={name}
              className="tool"
              aria-pressed={show === Boolean(i)}
              onClick={() => set(Boolean(i))}
            >
              {i ? <Code /> : <Eye />}
              {name}
            </button>
          ))}
        </div>
        <div>
          {!show && (
            <button
              className="tool"
              aria-label="Reset example"
              title="Reset example"
              onClick={() => reset(key + 1)}
            >
              <RotateCcw />
            </button>
          )}
          <CopyButton text={code} />
        </div>
      </div>
      <div hidden={show}>
        <div className="stage dots">
          <Example key={key} />
        </div>
      </div>
      {show && <Source text={code} />}
      {show && entry.pickerCss && <Block lang="css" text={entry.pickerCss} />}
    </div>
  );
}
function Detail({ entry }) {
  const index = items.indexOf(entry);
  const utility = entry.group === "Utilities";
  return (
    <>
      <div className="crumb">
        <a href="#components">Components</a>
        <ChevronRight />
        {entry.group}
      </div>
      <h1>{label(entry.name)}</h1>
      <p className="lead">{entry.description}</p>
      <Demo entry={entry} />
      <h2>{utility ? "Parameters" : "API Reference"}</h2>
      {entry.element && (
        <p className="element">
          Renders{" "}
          {entry.name === "SegmentedControl"
            ? "a group of radio inputs inside "
            : entry.name === "AmountInput"
              ? "a labelled "
              : ""}
          <code>&lt;{entry.element}&gt;</code>.
          {entry.props.length === 0 && " This component has no custom props."}
        </p>
      )}
      {entry.props.length > 0 && (
        <div className="scroll">
          <table>
            <thead>
              <tr>
                <th>{utility ? "Name" : "Prop"}</th>
                <th>Type</th>
                <th>{utility ? "Description" : "Default"}</th>
              </tr>
            </thead>
            <tbody>
              {entry.props.map(([name, type, value, description]) => (
                <tr key={name}>
                  <td>
                    {description ? (
                      <details>
                        <summary>
                          <code>{name}</code>
                          <span aria-hidden="true">ⓘ</span>
                        </summary>
                        <div>{description}</div>
                      </details>
                    ) : (
                      <code>{name}</code>
                    )}
                  </td>
                  <td>
                    <code>{type}</code>
                  </td>
                  <td>
                    {utility ? (
                      value
                    ) : (
                      <>
                        <span className="mobile-default">Default </span>
                        <code>{value}</code>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <h2>Usage</h2>
      <p>{entry.tip}</p>
      {entry.group !== "Utilities" && (
        <p>
          See <a href="#install">Installation</a> for the stylesheet and theme
          setup.
        </p>
      )}
      <footer>
        {[-1, 1].map((delta) => {
          const other = items[index + delta];
          return other ? (
            <a key={delta} href={"#" + other.name}>
              {delta < 0 && <ArrowLeft />}
              {label(other.name)}
              {delta > 0 && <ArrowRight />}
            </a>
          ) : (
            <span key={delta} />
          );
        })}
      </footer>
    </>
  );
}
function Sample({ name }) {
  switch (name) {
    case "Button":
      return (
        <>
          <Button>
            Continue <ArrowRight size={15} />
          </Button>
          <Button variant="secondary">Back</Button>
        </>
      );
    case "IconButton":
      return (
        <>
          {[Plus, Heart, Star].map((Icon, i) => (
            <IconButton
              aria-label="Example"
              key={i}
              variant={i ? "secondary" : "primary"}
            >
              <Icon size={18} />
            </IconButton>
          ))}
        </>
      );
    case "AssetButton":
      return <AssetButton icon={<img src={usdc} alt="" />}>USDC</AssetButton>;
    case "Input":
      return (
        <Input readOnly placeholder="Search assets" style={{ maxWidth: 190 }} />
      );
    case "AmountInput":
      return (
        <div style={{ width: 244, transform: "scale(.84)", flexShrink: 0 }}>
          <AmountInput
            label="Amount"
            readOnly
            defaultValue="2.50"
            asset={
              <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <img src={eth} alt="" width={26} height={26} />
                ETH
              </span>
            }
            hint="$5,000.00"
          />
        </div>
      );
    case "SegmentedControl":
      return (
        <SegmentedControl
          label="Interval"
          options={["Day", "Week", "Month"].map((value) => ({
            label: value,
            value,
          }))}
          value="Week"
          onChange={() => {}}
        />
      );
    case "Card":
      return (
        <Card style={{ width: 174, padding: 18 }}>
          <small>Balance</small>
          <div style={{ fontSize: 22, fontWeight: 600 }}>1,024.00</div>
        </Card>
      );
    case "Badge":
      return (
        <>
          <Badge tone="success">Active</Badge>
          <Badge tone="warning">Pending</Badge>
        </>
      );
    case "Skeleton":
      return (
        <div style={{ width: 164, display: "grid", gap: 10 }}>
          <Skeleton style={{ width: "50%" }} />
          <Skeleton />
          <Skeleton style={{ width: "80%" }} />
        </div>
      );
    case "Theme":
      return (
        <>
          {["light", "dark"].map((mode) => (
            <Theme
              key={mode}
              mode={mode}
              style={{
                borderRadius: 16,
                padding: "16px 22px",
                fontSize: 28,
                border: "1px solid var(--sh-edge)",
              }}
            >
              Aa
            </Theme>
          ))}
        </>
      );
    default:
      return (
        <code>
          {name === "formatUnits" ? "1234500n → 1.2345" : "0x1234…cdef"}
        </code>
      );
  }
}
function Catalog() {
  const [filter, set] = useState("All");
  return (
    <>
      <h1>Components</h1>
      <p className="lead">
        Explore the controls and utilities. Select one to try it and copy the
        code.
      </p>
      <div className="filters">
        {["All", ...groups].map((g) => (
          <button key={g} aria-pressed={g === filter} onClick={() => set(g)}>
            {g}
          </button>
        ))}
      </div>
      <div className="grid">
        {items
          .filter((e) => filter === "All" || e.group === filter)
          .map((e) => (
            <div className="tile" key={e.name}>
              <div inert={true} aria-hidden="true" className="sample dots">
                <Sample name={e.name} />
              </div>
              <a href={"#" + e.name}>
                {label(e.name)}
                <ArrowUpRight />
              </a>
            </div>
          ))}
      </div>
    </>
  );
}
function App() {
  const [page, setPage] = useState(route);
  const [mode, setMode] = useState(
    () => localStorage.getItem("mode") || "dark",
  );
  const [query, search] = useState("");
  const [open, toggle] = useState(false);
  const field = useRef(null);
  const entry = items.find((e) => e.name === page);
  useEffect(() => {
    const navigate = () => {
      setPage(route());
      search("");
      toggle(false);
      window.scrollTo(0, 0);
    };
    const key = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        toggle(true);
        requestAnimationFrame(() => field.current.focus());
      }
      if (e.key === "Escape") {
        toggle(false);
        search("");
        field.current.blur();
      }
    };
    window.addEventListener("hashchange", navigate);
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("hashchange", navigate);
      window.removeEventListener("keydown", key);
    };
  }, []);
  useEffect(() => {
    document.title =
      (entry
        ? label(entry.name)
        : page === "install"
          ? "Installation"
          : "Components") + " · Hush UI";
    localStorage.setItem("mode", mode);
    document.documentElement.style.background =
      mode === "dark" ? "#090707" : "#fff";
  }, [mode, page]);
  const results = items.filter((e) => matches(e, query));
  const link = (name, text, icon) => (
    <a
      key={name}
      href={"#" + name}
      aria-current={page === name ? "page" : undefined}
      onClick={() => {
        toggle(false);
        search("");
      }}
    >
      {icon}
      {text}
    </a>
  );
  return (
    <Theme mode={mode} className="docs">
      <header className="bar">
        <button
          className="tool mobile"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => toggle(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <a className="brand" href="#components">
          <img width="32" height="32" src={logo} alt="" />
          Hush UI
        </a>
        <small className="version">v0.2.0</small>
        <div className="right">
          <a href={repo} target="_blank" rel="noreferrer">
            GitHub <ArrowUpRight />
          </a>
          <button
            className="tool"
            aria-label={
              "Use " + (mode === "dark" ? "light" : "dark") + " theme"
            }
            onClick={() => setMode(mode === "dark" ? "light" : "dark")}
          >
            {mode === "dark" ? <Sun /> : <Moon />}
          </button>
        </div>
      </header>
      <div className="layout">
        {open && (
          <button
            className="shade"
            aria-label="Close navigation"
            onClick={() => toggle(false)}
          />
        )}
        <nav className={open ? "open" : ""} aria-label="Documentation">
          <div className="search">
            <Search />
            <input
              type="search"
              placeholder="Search docs"
              aria-label="Search docs"
              ref={field}
              value={query}
              onChange={(e) => search(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && results.length) {
                  location.hash = results[0].name;
                  search("");
                  toggle(false);
                }
              }}
            />
            {!query && <kbd>⌘ K</kbd>}
          </div>
          {!query && (
            <>
              {link("install", "Installation", <BookOpen />)}
              {link("components", "Components", <LayoutGrid />)}
            </>
          )}
          {groups.map(
            (g) =>
              results.some((e) => e.group === g) && (
                <section key={g}>
                  <h3>{g}</h3>
                  {results
                    .filter((e) => e.group === g)
                    .map((e) => link(e.name, label(e.name)))}
                </section>
              ),
          )}
          {!results.length && <p>No results. Try “amount” or “button”.</p>}
        </nav>
        <main key={page}>
          {entry ? (
            <Detail entry={entry} />
          ) : page === "install" ? (
            <Setup />
          ) : (
            <Catalog />
          )}
        </main>
      </div>
    </Theme>
  );
}
createRoot(document.querySelector("#root")).render(<App />);
