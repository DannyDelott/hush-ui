# Hush UI

[Browse the components](https://dannydelott.github.io/hush-ui/) · [Installation](https://dannydelott.github.io/hush-ui/#install) · [Amount input](https://dannydelott.github.io/hush-ui/#AmountInput)

Hush UI provides React components and two format helpers. Use React 18.2 or 19 and Tailwind CSS 4.
The CSS applies to the theme and its controls. The host supplies the font, assets, data and application logic.

## Use the library

Install the Git tag with Node 22.13 or later. Allow the package to run its build script.

```sh
npm install tailwindcss@^4 github:DannyDelott/hush-ui#v0.7.0
```

Add these imports to the stylesheet that Tailwind processes.

```css
@import "tailwindcss";
@import "hush-ui/style.css";
```

```tsx
import { AmountInput, AssetButton, Theme, formatUnits } from "hush-ui";

export function Quantity({ balance }: { balance: bigint | null }) {
  return (
    <Theme mode="dark">
      <AmountInput
        label="Amount"
        asset={
          <AssetButton disabled showChevron={false} icon={<img src="/usdc.svg" alt="" />}>
            USDC
          </AssetButton>
        }
        hint={formatUnits(balance, 6)}
      />
    </Theme>
  );
}
```

Use the input value as text until your application validates the decimal precision.
Import `formatUnits` and `shortenAddress` from `hush-ui/format` to use the helpers without a React import.

## Amount fields

Use `AmountInput` with an asset selector for an editable amount. Choose `output` for the second side of a pair.
Use `fixed` for deposits, `centered` for an amount with its ticker, and `total` for a right-aligned value.
Set `precision` to limit fractional digits. Set `groupDigits` to group thousands when the input loses focus.
`AmountPair` joins two fields with a plus sign or a reverse button.
`AmountBalance` and `AmountPresets` let the application supply values without a wallet dependency.

## Colors and motion

Use the [color palette](https://dannydelott.github.io/hush-ui/#Colors) to compare 23 roles across both themes.
Tailwind classes such as `bg-sh-panel`, `text-sh-strong` and `border-sh-edge` follow the nearest theme.
The equivalent CSS variables are `--sh-panel`, `--sh-strong` and `--sh-edge`.
The danger button has low contrast in light mode. Use a primary button and text-sh-error for higher contrast.

[RadioGroup](https://dannydelott.github.io/hush-ui/#RadioGroup/chart-time-range) and [Tabs](https://dannydelott.github.io/hush-ui/#Tabs/underline-tabs) share an animated selection indicator.
The indicator moves immediately when the operating system requests reduced motion.

Use `Disclosure` for a single section. Wrap related sections in `Accordion` to keep one open at a time.
Set `multiple` to let each section open independently.
Browsers that support intrinsic size transitions animate the panel. Other browsers preserve the native toggle.
The panel and chevron respond immediately when the user requests reduced motion.

## Typography and layout

Use [Heading](https://dannydelott.github.io/hush-ui/#Heading) for the document outline.
Use [Text](https://dannydelott.github.io/hush-ui/#Text) for prose and [DataText](https://dannydelott.github.io/hush-ui/#DataText) for numbers.
> **Fonts are separate.** The docs use Innovator Grotesk VF under license. The package does not include a font license or font files.

Set `--sh-font` and `--sh-mono` on your theme to use your own fonts.
Hush UI reads `--font-innovator` and `--font-diatype-mono` from the host.
For self-hosted fonts, put licensed copies of `InnovatorGroteskVF-VF.ttf` and `ABCDiatypeMonoVariable.ttf` in `public/fonts/`.
Add `@import "hush-ui/fonts.css";` beside the theme import. The package excludes the font files.

Use [Card](https://dannydelott.github.io/hush-ui/#Card) alone or compose its header, title, description, body, actions and footer.
[Dialog](https://dannydelott.github.io/hush-ui/#Dialog) includes a title and close button. Add a body and footer for longer forms.

## Button sizes and layout

Use `size` for padding, height and text. Use `variant` for appearance and `fullWidth` to fill the container.
Set the maximum width and gaps on the parent. Use `Button.Link` for navigation.

```tsx
<div className="w-full max-w-md">
  <Button size="xl" fullWidth onClick={connect}>
    Connect Wallet
  </Button>
</div>
```

## Tooltip composition

Supply one focusable child and put the explanation in `label`. The child keeps its styles, ref, and event handlers.
Replace the old `variant="info"` with an icon button that has an accessible name.

```tsx
import { Button, Tooltip } from "hush-ui";

<Tooltip label="The total before fees.">
  <Button variant="secondary">Gross amount</Button>
</Tooltip>
```

## Upgrade from 0.3

Use `RadioGroup` for a single form value. The `SegmentedControl` export remains available as an alias.
Use `Tabs` when each choice has its own panel. Set `showChevron={false}` for an immediate asset choice.

## Upgrade from 0.1

Replace the previous CSS prefix with `sh-` in custom selectors and properties.
For example, set `--sh-font` on `.sh-theme` to use your own font.

## Develop

Run `npm ci`, then `npm run dev` to open the docs. Press Command+K or Control+K to search.
Run `npm run docs:fonts -- /path/to/fonts` for a private preview with the application fonts. Keep the output in `.private/`.
Run `npm run docs:build` to build the static site in `site/`.
Each push to `main` publishes the docs to GitHub Pages. The site install command uses the exact commit that built the examples.
Open tabs check for updates every five minutes and when you return to the tab. Select **Refresh** to load the update.
Run `npm pack` to build the package.

## Verify

Use Node 24 and macOS for the reference screenshots. Install Chromium with `PLAYWRIGHT_SKIP_BROWSER_GC=1 npx playwright install chromium --only-shell`.
Run `npm test` with the development server stopped. The tests cover precision, keyboard input, responsive controls and docs navigation.
Four Chromium screenshots check both themes at 390 and 960 pixels with Arial. The tests allow zero pixel differences.

### Review visual changes

Each pull request to `main` builds the base commit and the proposed merge in separate GitHub Actions jobs.
Playwright captures the docs in Chromium at 390 × 844 with touch and at 1280 × 900 with a mouse.
Each size covers both themes. The comparison checks image dimensions and every color and alpha channel with zero tolerance.

For a change, open **Visual review** on the pull request. The comment shows up to eight comparisons for branches in this repository.
From left to right, each image shows the baseline, the proposal and the proposal with changed pixels highlighted in pink. Removed areas use the baseline for context.
Download `visual-report` from the review run for all images and the list of pixel counts.
The review run keeps the artifact for 30 days. The `visual-diffs` branch stores the inline images.

If the changes are correct, select **Review deployments** and approve **visual-approval**.
This approval only records the visual review. It does not deploy the site.
Merge the pull request to set the baseline for future comparisons. A new commit needs a new comparison.
If a change is incorrect, reject the review and push a correction.

Run **Visual captures** manually on `main` to compare two independent builds of the same commit.
For a local comparison, start with a clean base checkout and run the following commands.

```sh
npm ci
npx playwright install chromium
npm run visual:capture
mv tests/visual-current tests/visual-baseline
```

Apply the change. Run `npm run visual:capture` again, then `npm run visual:compare`.
Inspect `visual-report/summary.json` and the numbered PNG files. The comparison exits with 1 for differences and 2 for errors.
Remove the previous local baseline before you create another one. Git ignores all three directories.

Add the basic example to each new docs page. Each variation gets a screenshot automatically. Add custom interactions to `tests/catalog.visual.js`.
Keep examples deterministic. The tests fix the clock and disable motion. Separate behavior tests cover interactions and transitions.
