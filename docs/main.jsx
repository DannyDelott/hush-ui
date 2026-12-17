import React, { useState, useEffect, useRef } from "react";
import { version } from "../package.json";
import DocsUpdate, { revision } from "./DocsUpdate.jsx";
import { createRoot } from "react-dom/client";
import {
  Info,
  ArrowUpRight,
  Search,
  Menu,
  Copy,
  Check,
  BookOpen,
  Palette,
  Shapes,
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
const Source = React.lazy(() => import("./source.jsx"));
import {
  Theme,
  ThemeSwitch,
  PageHeader,
  Tooltip,
  NonIdealState,
  Stats,
  Button,
  IconButton,
  AssetButton,
  Input,
  AmountInput,
  RadioGroup,
  Card,
  Skeleton,
  Table,
  SortHeader,
} from "../src/index.tsx";
import "../app.css";
import "./docs.css";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import logo from "./shield-mark.svg";
import { Icons } from "./icons.jsx";
import { Colors } from "./colors.jsx";
import { entries } from "./catalog.jsx";

const groups = [
  "Actions",
  "Inputs",
  "Display",
  "Typography",
  "Data display",
  "Navigation",
  "Overlays",
  "Feedback",
  "Foundations",
  "Utilities",
].filter((group) => entries.some((e) => e.group === group));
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
    ...(entry.parts ?? []).flatMap((part) => [
      part.name,
      part.name.replace(".", ""),
    ]),
    entry.description,
    ...entry.variations.map((v) => v.title),
  ]
    .join(" ")
    .toLowerCase()
    .includes(q.trim().toLowerCase());
const route = () => {
  if (location.hash === "#Input/search-with-live-results")
    history.replaceState(null, "", "#SearchInput/search-with-live-results");
  const name = location.hash.slice(1).split("/")[0];
  if (name === "Badge") return "Chip";
  if (name === "EmptyState") return "NonIdealState";
  return name === "SegmentedControl" ? "RadioGroup" : name || "components";
};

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
function Snippet({ text, lang }) {
  return (
    <React.Suspense
      fallback={
        <div className="source">
          <pre>{text}</pre>
        </div>
      }
    >
      <Source text={text} lang={lang} />
    </React.Suspense>
  );
}
function Block({ text, lang }) {
  return (
    <div className="frame">
      <div className="tools">
        <b>{lang || "JSX"}</b>
        <CopyButton text={text} />
      </div>
      <Snippet text={text} lang={lang} />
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
        declarations, component styles and an optional font stylesheet.
      </p>
      <Block
        lang="shell"
        text={`npm install tailwindcss@^4 github:DannyDelott/hush-ui#${revision ?? "v" + version}`}
      />
      <h2>Icons</h2>
      <p>
        Examples use Lucide for interface icons and cryptocurrency-icons for
        token artwork. See <a href="#Icons">Icons</a> for install commands and
        asset files.
      </p>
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
      <aside
        role="note"
        aria-label="Font setup"
        className="my-6 flex items-start gap-3 rounded-2xl border border-sh-tint bg-sh-panel p-5"
      >
        <Info size={18} aria-hidden className="mt-1 shrink-0" />
        <div>
          <strong>Fonts are separate</strong>
          <p>
            These docs use Innovator Grotesk VF. Hush UI also supports ABC
            Diatype Mono for numeric data. The package excludes both fonts. Use
            your own licensed copies to match the type and spacing.
          </p>
        </div>
      </aside>
      <h2>Set the fonts</h2>
      <p>
        Hush UI reads <code>--font-innovator</code> and{" "}
        <code>--font-diatype-mono</code> from your app. If your app already sets
        these variables, skip this step.
      </p>
      <p>
        Otherwise, put <code>InnovatorGroteskVF-VF.ttf</code> and{" "}
        <code>ABCDiatypeMonoVariable.ttf</code> in <code>public/fonts/</code>.
        Add this import beside the theme imports.
      </p>
      <Block lang="css" text={'@import "hush-ui/fonts.css";'} />
      <p>
        To use different fonts, set <code>--sh-font</code> and{" "}
        <code>--sh-mono</code> on your theme.
      </p>
      <p>
        See <a href="#Heading">Heading</a>, <a href="#Text">Text</a> and{" "}
        <a href="#DataText">Data Text</a> for the type scale.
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
      {show && <Snippet text={code} />}
    </div>
  );
}
function Reference({ entry, utility = false, part = false }) {
  return (
    <>
      {part && (
        <>
          <h3 className="mt-7 mb-2 text-lg font-semibold">
            <code>{entry.name}</code>
          </h3>
          <p>{entry.description}</p>
        </>
      )}
      {entry.element && (
        <p className="element">
          Renders{" "}
          {entry.name === "RadioGroup"
            ? "a group of radio inputs inside "
            : entry.name === "AmountInput"
              ? "a labelled "
              : ""}
          <code>&lt;{entry.element}&gt;</code>
          {entry.name === "ListRow" && (
            <>
              {" "}
              or <code>&lt;button&gt;</code> with <code>as="button"</code>
            </>
          )}
          .
          {entry.props.length === 0 &&
            !part &&
            " This component has no custom props."}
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
                      <div className="prop-name">
                        <code>{name}</code>
                        {value === "Required" && <small>Required</small>}
                        <Tooltip label={description}>
                          <IconButton
                            variant="info"
                            aria-label={"About " + name}
                          >
                            <Info size={11} aria-hidden="true" />
                          </IconButton>
                        </Tooltip>
                      </div>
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
    </>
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
          {entry.name === "AssetButton" && (
            <a href="#AssetButton/without-a-picker">Without a picker</a>
          )}
          <a href={"#" + entry.name + "/api-reference"}>
            {utility ? "Parameters" : "API Reference"}
          </a>
          {entry.variations.map((v) => (
            <a key={v.id} href={"#" + entry.name + "/" + v.id}>
              {v.title}
            </a>
          ))}
        </div>
      )}
      <section
        aria-label="Basic example"
        id={
          entry.name === "AssetButton"
            ? "AssetButton/without-a-picker"
            : undefined
        }
      >
        {entry.name === "AssetButton" && <h2>Without a picker</h2>}
        <Demo entry={entry} />
      </section>
      <h2 id={entry.name + "/api-reference"}>
        {utility ? "Parameters" : "API Reference"}
      </h2>
      <Reference entry={entry} utility={utility} />
      {entry.parts?.map((part) => (
        <Reference key={part.name} entry={part} part />
      ))}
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
    case "PageHeader":
      return <PageHeader title="Assets" />;
    case "AmountInput":
      return (
        <div className="w-[244px] shrink-0 scale-[.84]">
          <AmountInput
            label="Amount"
            readOnly
            defaultValue="2.50"
            asset={
              <AssetButton icon={<img src={eth} alt="" />}>ETH</AssetButton>
            }
            hint="$5,000.00"
          />
        </div>
      );
    case "RadioGroup":
      return (
        <RadioGroup
          label="Interval"
          options={["Day", "Week", "Month"].map((value) => ({
            label: value,
            value,
          }))}
          value="Week"
          onChange={() => {}}
        />
      );
    case "Table":
    case "SortHeader":
      return (
        <div className="w-full px-4">
          <Table compact label="Balances">
            <thead>
              <tr>
                {name === "Table" ? (
                  <th scope="col">Asset</th>
                ) : (
                  <SortHeader direction="ascending" onSort={() => {}}>
                    Asset
                  </SortHeader>
                )}
                <th scope="col" className="text-end">
                  Balance
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>BTC</td>
                <td className="text-end">0.014</td>
              </tr>
              <tr>
                <td>ETH</td>
                <td className="text-end">2.75</td>
              </tr>
            </tbody>
          </Table>
        </div>
      );
    case "NonIdealState":
      return (
        <NonIdealState
          variant="compact"
          title="No results"
          description="Try a different search."
        />
      );
    case "Stats":
      return (
        <div className="w-full px-4">
          <Stats variant="compact">
            <Stats.Item label="Balance" value="$8.67" tone="success" />
            <Stats.Item label="Accounts" value="1" />
          </Stats>
        </div>
      );
    case "Card":
      return (
        <Card className="w-[174px] p-4.5">
          <small>Balance</small>
          <div className="text-[22px] font-semibold">1,024.00</div>
        </Card>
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
    case "formatUnits":
    case "shortenAddress":
      return (
        <code>
          {name === "formatUnits" ? "1234500n → 1.2345" : "0x1234…cdef"}
        </code>
      );
    default: {
      const Preview = items.find((item) => item.name === name).Example;
      return (
        <div className="flex w-full min-w-0 items-center justify-center px-4">
          <Preview />
        </div>
      );
    }
  }
}
function Catalog() {
  const [filter, set] = useState("All");
  return (
    <>
      <h1>Components</h1>
      <p className="lead">
        Explore the controls and utilities. Select one to try it and copy the
        code. See <a href="#Icons">Icons</a> for the icon packages used in
        examples.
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
      const target = document.getElementById(
        location.hash
          .slice(1)
          .replace(/^Badge(?:\/.*)?$/, "Chip/status-labels")
          .replace(
            /^Checkbox\/select-all-folders$/,
            "Checkbox/select-all-assets",
          ),
      );
      if (target) target.scrollIntoView();
      else window.scrollTo(0, 0);
    };
    scroll();
    const navigate = () => {
      setPage(route());
      if (document.activeElement !== field.current) search("");
      toggle(false);
      requestAnimationFrame(scroll);
    };
    const key = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        toggle(mobile.matches);
        requestAnimationFrame(() => field.current.focus());
      }
      if (
        e.key === "Escape" &&
        (field.current === document.activeElement ||
          document.querySelector(".sidebar.open"))
      ) {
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
          : page === "Colors" || page === "Icons"
            ? page
            : "Components") + " · Hush UI";
    try {
      localStorage.setItem("mode", mode);
    } catch {
      return;
    }
  }, [mode, page]);
  const colors = {
    name: "Colors",
    group: "Foundations",
    keywords: "palette swatches color tokens colours themes",
    variations: [],
  };
  const icons = {
    name: "Icons",
    keywords: "lucide-react cryptocurrency-icons artwork token solana svg",
    variations: [],
  };
  const results = [colors, icons, ...items].filter((e) => matches(e, query));
  const term = query.trim().toLowerCase().replaceAll(" ", "");
  const best =
    results.find((item) => item.name.toLowerCase() === term) ??
    results.find((item) => item.name.toLowerCase().startsWith(term)) ??
    results[0];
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
      <DocsUpdate />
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
        <small className="version" title={revision}>
          v{version}
        </small>
        <div className="right">
          <a href={repo} target="_blank" rel="noreferrer">
            GitHub <ArrowUpRight />
          </a>
          <ThemeSwitch mode={mode} onModeChange={setMode} />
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
                if (e.key === "Enter" && term && results.length) {
                  location.hash = best.name;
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
          {results.includes(colors) && link("Colors", "Colors", <Palette />)}
          {results.includes(icons) && link("Icons", "Icons", <Shapes />)}
          {groups.map(
            (g) =>
              results.some((e) => e !== colors && e.group === g) && (
                <section key={g}>
                  <h3>{g}</h3>
                  {results
                    .filter((e) => e !== colors && e.group === g)
                    .map((e) => link(e.name, label(e.name)))}
                </section>
              ),
          )}
          {!results.length && <p>No results. Try “amount” or “button”.</p>}
        </nav>
        <main inert={open || undefined} key={page}>
          {entry ? (
            <Detail entry={entry} />
          ) : page === "Colors" ? (
            <Colors />
          ) : page === "Icons" ? (
            <Icons Block={Block} />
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
