# Hush UI

[Browse the components](https://dannydelott.github.io/hush-ui/) · [Installation](https://dannydelott.github.io/hush-ui/#install) · [Amount input](https://dannydelott.github.io/hush-ui/#AmountInput)

Hush UI provides React components and two format helpers. Use React 18.2 or 19 and Tailwind CSS 4.
The CSS applies to the theme and its controls. The host supplies the font, assets, data and application logic.

## Use the library

Install the Git tag with Node 22.13 or later. Allow the package to run its build script.

```sh
npm install tailwindcss@^4 github:DannyDelott/hush-ui#v0.4.0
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

## Colors and motion

Use the [color palette](https://dannydelott.github.io/hush-ui/#Colors) to compare 23 roles across both themes.
Tailwind classes such as `bg-sh-panel`, `text-sh-strong` and `border-sh-edge` follow the nearest theme.
The equivalent CSS variables are `--sh-panel`, `--sh-strong` and `--sh-edge`.
The light theme uses darker red text for destructive actions.

[RadioGroup](https://dannydelott.github.io/hush-ui/#RadioGroup/chart-time-range) and [Tabs](https://dannydelott.github.io/hush-ui/#Tabs/underline-tabs) share an animated selection indicator.
The indicator moves immediately when the operating system requests reduced motion.

## Typography and layout

Use [Heading](https://dannydelott.github.io/hush-ui/#Heading) for the document outline.
Use [Text](https://dannydelott.github.io/hush-ui/#Text) for prose and [DataText](https://dannydelott.github.io/hush-ui/#DataText) for numbers.
Set `--sh-font` and `--sh-mono` on your theme to use your own fonts.
The package includes no font files.

Use [Card](https://dannydelott.github.io/hush-ui/#Card) alone or compose its header, title, description, body, actions and footer.
[Dialog](https://dannydelott.github.io/hush-ui/#Dialog) includes a title and close button. Add a body and footer for longer forms.

## Upgrade from 0.3

Use `RadioGroup` for a single form value. The `SegmentedControl` export remains available as an alias.
Use `Tabs` when each choice has its own panel. Set `showChevron={false}` for an immediate asset choice.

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
