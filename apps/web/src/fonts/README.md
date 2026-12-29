# Fonts

`Geist-Variable.subset.woff2` and `GeistMono-Variable.subset.woff2` are subsets of the variable Geist fonts
from the `geist` npm package (SIL Open Font License 1.1, see `LICENSE-Geist-OFL.txt`). They keep all weights
(variable `wght` axis) but only Basic Latin, Latin-1, Latin Extended-A and the typographic symbols the UI uses
(– — ‘ ’ “ ” • · … ₹ € → ↑ ↗ ✓ ⌘ ↵ ×), which halves their size (≈68 KB → ≈36 KB each).

Regenerate with `node scripts/subset-fonts.mjs` (needs `subset-font`, e.g. `npm i --prefix /tmp/subset subset-font`
and `NODE_PATH=/tmp/subset/node_modules`).

**What ships:** only `Geist-Variable.subset.woff2`, preloaded through `next/font/local` (`src/lib/fonts.ts`,
`display: swap`, Arial-based size-adjusted fallback). Numbers, salaries and timestamps use the system monospace
stack (`--font-mono` in `globals.css`): Geist Mono is kept here for reference but is not loaded — its 37 KB
download sat on the critical path of every text LCP in Lighthouse's trace graph (W2/W3 measurement) while never
rendering the LCP element itself.
