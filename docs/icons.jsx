import React from "react";
import { ArrowUpRight, Check, Copy, Info, Search, X } from "lucide-react";
import { AssetIcon } from "../src/index.tsx";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";

export function Icons({ Block }) {
  return (
    <>
      <h1>Icons</h1>
      <p className="lead">
        Use Lucide for controls and token artwork for assets. Install the
        packages that your examples import.
      </p>
      <h2>Interface icons</h2>
      <Block lang="shell" text="npm install lucide-react" />
      <div className="my-5 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
        {Object.entries({ Search, Copy, Check, Info, ArrowUpRight, X }).map(
          ([name, Icon]) => (
            <div
              key={name}
              className="flex flex-col items-center gap-3 rounded-2xl border border-sh-tint bg-sh-panel py-5"
            >
              <Icon size={18} aria-hidden />
              <code className="text-xs">{name}</code>
            </div>
          ),
        )}
      </div>
      <p>
        Give an <a href="#IconButton">Icon Button</a> an accessible name. Hide
        the decorative icon from screen readers.
      </p>
      <Block
        text={
          'import { Search } from "lucide-react";\nimport { IconButton } from "hush-ui";\n\n<IconButton aria-label="Search">\n  <Search size={18} aria-hidden />\n</IconButton>'
        }
      />
      <h2>Token icons</h2>
      <Block lang="shell" text="npm install cryptocurrency-icons" />
      <div className="my-5 flex flex-wrap gap-6">
        {[
          ["ETH", eth],
          ["USDC", usdc],
          ["SOL", "./tokens/sol.png"],
        ].map(([symbol, src]) => (
          <span key={symbol} className="flex items-center gap-2">
            <AssetIcon symbol={symbol} src={src} />
            {symbol}
          </span>
        ))}
      </div>
      <p>
        Pass the image URL to <a href="#AssetIcon">Asset Icon</a>. Use{" "}
        <a href="#IconStack">Icon Stack</a> for a pair.
      </p>
      <Block
        text={
          'import eth from "cryptocurrency-icons/svg/color/eth.svg";\nimport { AssetIcon } from "hush-ui";\n\n<AssetIcon symbol="ETH" src={eth} />'
        }
      />
      <p>
        For examples that use <code>./tokens/sol.png</code>, save the{" "}
        <a href="./tokens/sol.png" download>
          Solana icon
        </a>{" "}
        in <code>public/tokens/</code>.
      </p>
    </>
  );
}
