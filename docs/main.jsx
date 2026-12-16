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
import "../app.css";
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
    ...entry.variations.map((v) => v.title),
  ]
    .join(" ")
    .toLowerCase()
    .includes(q.trim().toLowerCase());
const route = () => location.hash.slice(1).split("/")[0] || "components";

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
        Use Hush UI with React 18.2 or 19 and Tailwind CSS 4.
      </p>
      <h2>Install the package</h2>
      <p>
        Install the tagged release from GitHub. The package includes TypeScript
        declarations and a single stylesheet.
      </p>
      <Block
        lang="shell"
        text="npm install tailwindcss@^4 github:DannyDelott/hush-ui#v0.3.0"
      />
      <h2>Set the theme</h2>
      <p>
        Add both imports to the CSS file that Tailwind processes. Wrap your
        controls in a Theme.
      </p>
      <Block
        lang="css"
        text={'@import "tailwindcss";\n@import "hush-ui/style.css";'}
      />
      <Block
        text={
          'import { Theme, Button } from "hush-ui";\n\nexport default function App() {\n  return (\n    <Theme mode="light">\n      <Button onClick={() => alert("Saved")}>Save</Button>\n    </Theme>\n  );\n}'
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
      {entry.variations.length > 0 && (
        <div className="jump-links" aria-label="On this page">
          <a href={"#" + entry.name + "/api-reference"}>API Reference</a>
          {entry.variations.map((v) => (
            <a key={v.id} href={"#" + entry.name + "/" + v.id}>
              {v.title}
            </a>
          ))}
        </div>
      )}
      <section aria-label="Basic example">
        <Demo entry={entry} />
      </section>
      {[entry, ...entry.variations].some((v) =>
        v.code.includes("cryptocurrency-icons/"),
      ) && (
        <p>
          Install the example icons with{" "}
          <code>npm install cryptocurrency-icons</code>.
        </p>
      )}
      <h2 id={entry.name + "/api-reference"}>
        {utility ? "Parameters" : "API Reference"}
      </h2>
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
                          {value === "Required" && <small>Required</small>}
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
                        <code>{value === "Required" ? "—" : value}</code>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {entry.variations.length > 0 && (
        <>
          <h2>Examples</h2>
          {entry.variations.map((v) => (
            <section
              className="variation"
              key={v.id}
              id={entry.name + "/" + v.id}
              aria-label={v.title}
            >
              <h3>
                <a href={"#" + entry.name + "/" + v.id}>{v.title}</a>
              </h3>
              <Demo entry={v} />
            </section>
          ))}
        </>
      )}
      <h2>Usage</h2>
      <p>{entry.tip}</p>
      {entry.group !== "Utilities" && (
        <p>
          See <a href="#install">Installation</a> for the stylesheet and theme
          setup.
        </p>
      )}
      <footer className="page-links">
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
        <Input readOnly placeholder="Search assets" className="max-w-[190px]" />
      );
    case "AmountInput":
      return (
        <div className="w-[244px] shrink-0 scale-[.84]">
          <AmountInput
            label="Amount"
            readOnly
            defaultValue="2.50"
            asset={
              <span className="flex items-center gap-1.5">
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
        <Card className="w-[174px] p-4.5">
          <small>Balance</small>
          <div className="text-[22px] font-semibold">1,024.00</div>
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
        <div className="grid w-[164px] gap-2.5">
          <Skeleton className="w-1/2" />
          <Skeleton />
          <Skeleton className="w-4/5" />
        </div>
      );
    case "Theme":
      return (
        <>
          {["light", "dark"].map((mode) => (
            <Theme
              key={mode}
              mode={mode}
              className="rounded-2xl border border-[var(--sh-edge)] px-5.5 py-4 text-[28px]"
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
      <div className="catalog-grid">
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
  const [mode, setMode] = useState(() => {
    try {
      return localStorage.getItem("mode") === "light" ? "light" : "dark";
    } catch {
      return "dark";
    }
  });
  const [query, search] = useState("");
  const [open, toggle] = useState(false);
  const field = useRef(null);
  const menu = useRef(null);
  const entry = items.find((e) => e.name === page);
  useEffect(() => {
    const mobile = matchMedia("(max-width: 830px)");
    const close = () => toggle(false);
    mobile.addEventListener("change", close);
    const scroll = () => {
      const target = document.getElementById(location.hash.slice(1));
      if (target) target.scrollIntoView();
      else window.scrollTo(0, 0);
    };
    scroll();
    const navigate = () => {
      setPage(route());
      search("");
      toggle(false);
      requestAnimationFrame(scroll);
    };
    const key = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        toggle(mobile.matches);
        requestAnimationFrame(() => field.current.focus());
      }
      if (e.key === "Escape") {
        toggle(false);
        search("");
        field.current.blur();
        if (mobile.matches && !document.querySelector("dialog[open]"))
          menu.current.focus();
      }
    };
    window.addEventListener("hashchange", navigate);
    window.addEventListener("keydown", key);
    return () => {
      mobile.removeEventListener("change", close);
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
    document.documentElement.dataset.mode = mode;
    try {
      localStorage.setItem("mode", mode);
    } catch {
      return;
    }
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
          ref={menu}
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
        <small className="version">v0.3.0</small>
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
        <nav
          className={open ? "sidebar open" : "sidebar"}
          aria-label="Documentation"
        >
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
        <main inert={open || undefined} key={page}>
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
