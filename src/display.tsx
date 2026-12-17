import {
  Children,
  type ComponentPropsWithoutRef,
  useId,
  useState,
  useEffect,
  useRef,
  type ReactNode,
} from "react";
import { Heading } from "./typography.js";
import { Check, Copy } from "lucide-react";
import { formatUnits, shortenAddress } from "./format.js";

type Asset = { symbol: string; src?: string };
type Size = "xs" | "sm" | "md" | "lg" | "xl";

export function AssetIcon({
  symbol,
  src,
  size = "md",
  network,
}: Asset & { size?: Size; network?: Asset }) {
  const [failed, setFailed] = useState<string>();
  return (
    <span
      className="sh-token"
      data-size={size}
      role="img"
      aria-label={network ? symbol + " on " + network.symbol : symbol}
    >
      {src && failed !== src ? (
        <img src={src} alt="" onError={() => setFailed(src)} />
      ) : (
        symbol.slice(0, 2).toUpperCase()
      )}
      {network && <AssetIcon {...network} size="xs" />}
    </span>
  );
}

export function IconStack({
  children,
  variant = "row",
  className = "",
  ...props
}: ComponentPropsWithoutRef<"span"> & {
  children: ReactNode;
  variant?: "row" | "header" | "feature" | "inline";
}) {
  return (
    <span
      {...props}
      className={`sh-icon-stack ${className}`}
      data-variant={variant}
    >
      {Children.map(children, (child) => child != null && <span>{child}</span>)}
    </span>
  );
}

export function AssetPair({
  first,
  second,
  size = "md",
}: {
  first: Asset;
  second: Asset;
  size?: Size;
}) {
  return (
    <IconStack className="sh-pair" variant="inline">
      <AssetIcon {...first} size={size} />
      <AssetIcon {...second} size={size} />
    </IconStack>
  );
}

export function AssetLabel({
  className = "",
  symbol,
  src,
  size = "md",
  network,
}: Asset & { size?: Size; network?: Asset; className?: string }) {
  return (
    <span className={`sh-asset-label ${className}`}>
      <span aria-hidden="true">
        <AssetIcon {...{ symbol, src, size, network }} />
      </span>
      {symbol}
      {network && <span className="sh-sr"> on {network.symbol}</span>}
    </span>
  );
}

export function CopyButton({
  value,
  label = "Copy",
  onCopy,
}: {
  value: string;
  label?: string;
  onCopy?: () => void;
}) {
  const [result, setResult] = useState<"success" | "error" | null>(null);
  const attempt = useRef(0);
  const status = useId();
  useEffect(() => {
    setResult(null);
    return () => {
      attempt.current++;
    };
  }, [value]);
  useEffect(() => {
    if (!result) return;
    const timeout = setTimeout(
      () => setResult(null),
      result === "success" ? 1500 : 3500,
    );
    return () => clearTimeout(timeout);
  }, [result]);
  async function copy() {
    const id = ++attempt.current;
    setResult(null);
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      if (id === attempt.current) setResult("error");
      return;
    }
    if (id === attempt.current) {
      setResult("success");
      onCopy?.();
    }
  }
  return (
    <span className="sh-copy">
      <button
        type="button"
        aria-label={label}
        aria-describedby={status}
        onClick={(event) => {
          event.stopPropagation();
          void copy();
        }}
      >
        {result === "success" ? (
          <Check size={12} color="var(--sh-success)" aria-hidden="true" />
        ) : (
          <Copy size={12} aria-hidden="true" />
        )}
      </button>
      <span
        id={status}
        role="status"
        className={result === "error" ? "sh-copy-error" : "sh-sr"}
      >
        {result === "success"
          ? "Copied"
          : result === "error"
            ? "Copy failed"
            : ""}
      </span>
    </span>
  );
}

export function Address({
  className = "",
  value,
  head = 6,
  tail = 4,
  copyable = true,
}: {
  className?: string;
  value: string;
  head?: number;
  tail?: number;
  copyable?: boolean;
}) {
  return (
    <span className={`sh-address ${className}`}>
      <bdi title={value} aria-label={value}>
        {shortenAddress(value, head, tail)}
      </bdi>
      {copyable && <CopyButton value={value} label="Copy address" />}
    </span>
  );
}

export function FormattedNumber({
  value,
  decimals = 0,
  prefix,
  suffix,
  loading = false,
}: {
  value: bigint | null | undefined;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  loading?: boolean;
}) {
  if (loading && value == null)
    return (
      <span
        role="status"
        aria-label="Loading value"
        aria-busy="true"
        className="sh-number-pending"
      >
        <span
          className="sh-skeleton sh-number-placeholder"
          aria-hidden="true"
        />
      </span>
    );
  const text = formatUnits(value, decimals);
  return (
    <span className="sh-number">
      {value == null ? (
        text
      ) : (
        <>
          {prefix}
          {text}
          {suffix}
        </>
      )}
    </span>
  );
}

type Instant = Date | number;
function timestamp(value: Instant) {
  const ms = new Date(value).getTime();
  return Number.isFinite(ms) ? ms : null;
}
function useClock(active: boolean, end = Infinity) {
  const [now, setNow] = useState<number>();
  useEffect(() => {
    if (!active) return;
    let timer: number;
    function tick() {
      const time = Date.now();
      setNow(time);
      if (time < end)
        timer = window.setTimeout(tick, Math.min(1000, end - time));
    }
    tick();
    return () => clearTimeout(timer);
  }, [active, end]);
  return now;
}
export function TimeAgo({
  date,
  locale = "en",
  format = "long",
}: {
  format?: "long" | "narrow";
  date: Instant;
  locale?: string;
}) {
  const ms = timestamp(date);
  const now = useClock(ms != null);
  if (ms == null) return <>—</>;
  const iso = new Date(ms).toISOString();
  const seconds = now == null ? 0 : Math.round((ms - now) / 1000);
  const scale =
    Math.abs(seconds) >= 86400
      ? 86400
      : Math.abs(seconds) >= 3600
        ? 3600
        : Math.abs(seconds) >= 60
          ? 60
          : 1;
  const unit =
    scale === 86400
      ? "day"
      : scale === 3600
        ? "hour"
        : scale === 60
          ? "minute"
          : "second";
  return (
    <time dateTime={iso} title={iso}>
      {now == null
        ? iso
        : new Intl.RelativeTimeFormat(locale, {
            numeric: "auto",
            style: format,
          }).format(Math.trunc(seconds / scale), unit)}
    </time>
  );
}
export function Countdown({
  until,
  format = "clock",
  expired = "Expired",
}: {
  until: Instant;
  format?: "clock" | "seconds";
  expired?: ReactNode;
}) {
  const end = timestamp(until);
  const now = useClock(end != null, end ?? 0);
  if (end == null || now == null) return <>—</>;
  const seconds = Math.ceil((end - now) / 1000);
  if (seconds <= 0) return <>{expired}</>;
  return (
    <time
      className="sh-number"
      role="timer"
      dateTime={new Date(end).toISOString()}
    >
      {format === "seconds"
        ? new Intl.NumberFormat("en", {
            style: "unit",
            unit: "second",
            unitDisplay: "long",
          }).format(seconds)
        : Math.floor(seconds / 60) +
          ":" +
          String(seconds % 60).padStart(2, "0")}
    </time>
  );
}

export function ListRow({
  className = "",
  leading,
  children,
  description,
  trailing,
}: {
  className?: string;
  leading?: ReactNode;
  children: ReactNode;
  description?: ReactNode;
  trailing?: ReactNode;
}) {
  return (
    <div className={`sh-row ${className}`}>
      {leading}
      <div className="sh-row-body">
        {children}
        {description != null && <small>{description}</small>}
      </div>
      {trailing}
    </div>
  );
}
export function PageHeader({
  title,
  description,
  actions,
}: {
  title: string;
  description?: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <header className="sh-page-header">
      <div>
        <Heading level={1} size="lg">
          {title}
        </Heading>
        {description != null && <div>{description}</div>}
      </div>
      {actions}
    </header>
  );
}
