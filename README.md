# Hush UI

[Browse the components](https://dannydelott.github.io/hush-ui/) · [Installation](https://dannydelott.github.io/hush-ui/#install) · [Amount input](https://dannydelott.github.io/hush-ui/#AmountInput)

Hush UI provides ten React components and two format helpers. Use React 18.2 or 19 and Tailwind CSS 4.
The CSS applies to the theme and its controls. The host supplies the font, assets, data and application logic.

## Use the library

Install the Git tag with Node 22.13 or later. Allow the package to run its build script.

```sh
npm install tailwindcss@^4 github:DannyDelott/hush-ui#v0.3.0
```

Add these imports to the stylesheet that Tailwind processes.

```css
@import "tailwindcss";
@import "hush-ui/style.css";
```

```tsx
import { AmountInput, Theme, formatUnits } from "hush-ui";

export function Quantity({ balance }: { balance: bigint | null }) {
  return (
    <Theme mode="dark">
      <AmountInput
        label="Amount"
        asset="TOKEN"
        hint={formatUnits(balance, 6)}
      />
    </Theme>
  );
}
```

Use the input value as text until your application validates the decimal precision.
Import `formatUnits` and `shortenAddress` from `hush-ui/format` to use the helpers without a React import.

## Upgrade from 0.1

Replace the previous CSS prefix with `sh-` in custom selectors and properties.
For example, set `--sh-font` on `.sh-theme` to use your own font.

## Develop

Run `npm ci`, then `npm run dev` to open the docs. Press Command+K or Control+K to search.
Run `npm run docs:build` to build the static site in `site/`.
Run `npm pack` to build the package.

## Verify

Use Node 24 and macOS for the reference screenshots. Install Chromium with `PLAYWRIGHT_SKIP_BROWSER_GC=1 npx playwright install chromium --only-shell`.
Run `npm test` with the development server stopped. The tests cover precision, keyboard input, responsive controls and docs navigation.
Four Chromium screenshots check both themes at 390 and 960 pixels with Arial. The tests allow zero pixel differences.
