# @easyjobs/web

The EasyJobs website: real-time internship and job search for India. It is built with Next.js 16 (App Router, RSC), React 19, Tailwind CSS v4, Radix (shadcn-style components), TanStack Query v5, nuqs, cmdk, vaul, sonner, motion and zustand.

It works on its own today in **mock mode** (an in-memory API with the same semantics as the real one), and switches to the real API (`apps/api`, prompts.md §0.5) with one env var.

## Quick start

```bash
pnpm install                          # from the repo root
pnpm --filter @easyjobs/web dev       # http://localhost:3000 (mock mode by default)
```

## Switching to the real API

The app reads the **repo-root `.env`** (loaded in `next.config.ts` via `@next/env`). Set:

```bash
NEXT_PUBLIC_USE_MOCKS=0
NEXT_PUBLIC_API_URL=http://localhost:4000
```

Then restart `pnpm --filter @easyjobs/web dev`, or rebuild with `build` + `start`. `NEXT_PUBLIC_*` values are inlined at build time, and in http mode the mock dataset is never shipped.

- The browser calls the API directly for refinements, suggestions and the SSE stream, so the API's CORS settings must allow `WEB_ORIGIN` (default `http://localhost:3000`).
- Server components use `API_INTERNAL_URL` when it's set (Docker or a private network). Otherwise they use `NEXT_PUBLIC_API_URL`.
- Every route, query string and response shape comes from `@easyjobs/contract`: `API_ROUTES`, `toQueryString`, `parseSearchQuery`, `jobPath`. Nothing is redefined here.

## Environment variables

| Var | Default | Notes |
|---|---|---|
| `NEXT_PUBLIC_USE_MOCKS` | `1` | `0` = real API. Build-time. |
| `NEXT_PUBLIC_API_URL` | `http://localhost:4000` | Public API base URL (browser and server). |
| `API_INTERNAL_URL` | (unset) | Optional server-only API base URL. |
| `NEXT_PUBLIC_SITE_URL` | `http://localhost:3000` | Canonical URLs, sitemap, JSON-LD, share links. |
| `NEXT_PUBLIC_MOCK_LATENCY_MS` | `120` | Simulated browser latency in mock mode, so skeletons and keepPreviousData are visible. |
| `LOGO_DEV_TOKEN` | (unset) | Optional, server-only. Lets the `/logo/<domain>` proxy fetch logo.dev images before the Google favicon. |

See `.env.example`.

## Scripts

| Script | What it does |
|---|---|
| `dev` / `build` / `start` | Next.js on port 3000 |
| `typecheck` | `tsc --noEmit` (strict) |
| `test` | Vitest: mock API filters, facets, sorts and stream; salary and other formatters; smart-query parser; `toQueryString` round trip; HTTP client against a stub §0.5 server |
| `e2e` | Playwright against a **production build** on :3005. Mock mode, desktop and Pixel 7. |
| `screenshots` | 20 review screenshots in `screenshots/`: `/`, `/jobs` with filters, a job page, `/companies` and `/saved`, at 1440×900 and 390×844, light and dark |

Helper scripts in `scripts/` (all optional):
- `console-check.mjs`: browser console errors per page. Set `BASE_URL`.
- `paint-timing.mjs`: FCP and LCP in headless Chromium.
- `h2-proxy.mjs`: a local HTTP/2 + TLS proxy for production-like Lighthouse runs.
- `subset-fonts.mjs`: regenerates the font subsets.

## How it's built

**Data layer (`src/lib/api/`).** There is one `JobsApi` interface (`types.ts`) with two implementations:
- **`http.ts`** uses `fetch` with `API_ROUTES` and `toQueryString`. It maps 404s to `null`, maps `ApiError` responses to `ApiRequestError`, and uses `EventSource` for `subscribe`.
- **`mock.ts`** + **`mock-data.ts`** generate ~400 open jobs and 8 closed ones, deterministically from a seeded PRNG and templates. The companies are real (Google, Razorpay, TCS…) with real domains and careers pages. Behaviour follows §0.5: text match on title, company and skills; every filter; disjunctive facets; 3 sorts; pagination; suggest; stats; companies. A simulated stream emits a realistic job every 6–12 s, biased towards the active filters.
  - Posting times are stored as offsets and turned into dates at query time, so the data always looks fresh and counts are deterministic.
  - Live job ids are self-describing (`lv-…`), so the server can render the page of a job the browser only saw on the stream.
- **`index.ts`** picks the implementation from `NEXT_PUBLIC_USE_MOCKS` through a lazy `import()`. The same `api` object works in server and client components.

**URL state (`src/lib/search-state.ts`).** All search state lives in the URL. Each key is parsed with `parseSearchQuery` and serialised with `toQueryString`. nuqs only provides shallow history updates (no server round trip) and keeps the components in sync. Back and forward work, and every search is shareable. `?job=<id>` holds the split-view selection and uses replace history. Location filters cover city, country and state/province; country and state names such as `India` / `Karnataka` are canonicalised (`IN` / `Karnataka`) so shared URLs and API queries agree.

**Rendering.** Pages are server components. `/` and `/jobs` render their first content on the server. The search page prefetches its first results page into TanStack Query on the server (`HydrationBoundary`); after that, refinements fetch on the client with `keepPreviousData`. Job pages are SSR with JSON-LD `JobPosting`, a canonical URL, an OG image (`/og/jobs/[id]` via `next/og`), 308 redirects to the canonical slug, and real 404s.

**Pages.**
- `/` (hero search, live strip, logo marquee, "Just posted" live feed, category bento, top companies, batch band)
- `/jobs`
- `/jobs/[id]/[[...slug]]`
- `/companies`, `/companies/[slug]`
- `/internships`, `/freshers`, `/remote`, `/off-campus`, `/work-from-home` (presets)
- `/saved` (tracker with CSV export)
- `/about`, 404 and error pages
- `sitemap.xml`, `robots.txt`, `manifest.webmanifest`
- Generated brand assets: `/icon` (PNG favicon), `/apple-icon`, `/icons/icon-192`, `/icons/icon-512`, `/icons/icon-maskable-512`, `/opengraph-image` and `/og/jobs/[id]` (all via `next/og` from the same mark as `icon.svg`)

**Design system (`src/app/globals.css`).**
- **Palette:** a neutral zinc base and one cobalt accent (`--brand`), with green reserved for New/Live. Light and dark themes both meet AA contrast.
- **Type and spacing:** Geist Sans (subset variable font in `src/fonts/`, OFL, preloaded) for text; the system monospace stack with `tabular-nums` for numbers, salaries and timestamps; an 8-pt rhythm, hairline borders and 12–16 px radii.
- **Motion:** CSS keyframes + Web Animations API + rAF only (no animation library on the search/home critical paths): hero counters and facet/tab counts tick with `NumberTicker` (fixed-width, no layout shift), result cards FLIP when a filter changes, new cards fade up, the bookmark pops on save, new "Just posted" rows flash in. Everything respects `prefers-reduced-motion`; the server-rendered list never animates on first paint.
- **Landing motion (home):** all server-rendered and CSS-only — slow-drifting aura blobs and a dot grid behind the hero, an animated gradient word in the headline (`text-aurora`), floating live job cards either side of the headline on `xl+` (hidden from assistive tech and tab order; the same jobs are links in the feed), a four-counter "by the numbers" band (`NumberTicker`), reveal-on-scroll via scroll-driven CSS animations (`animation-timeline: view()`, zero JS, no hidden state in browsers without support or with reduced motion), gradient step numbers in "How it works", hover glow/lift on bento and company tiles, and a cobalt closing CTA. Client-side navigations fade the new page in via `app/template.tsx` (skipped on first load so LCP is untouched).
- **Interaction:** filters use native, accessible controls: `<details>` sections, checkboxes, a `role="switch"` checkbox, a range slider and a `<select>` for sort. `?` or the `Shortcuts` button in the `/jobs` toolbar opens the keyboard-shortcut popover.
- **Job posting edge cases:** long titles/company names truncate or wrap at word boundaries, 10+ locations collapse to "first 3 +N more" (full list in the tooltip), missing logos fall back to the baked monogram, missing/non-INR salaries use the shared formatter, closed jobs replace the Apply CTA with "View original posting" and hide the sticky mobile bar, and postings tagged `suspicious` show a scam-guard callout on the job page and in the split preview.
- The full W3 before/after critique is in [`docs/design-review.md`](../../docs/design-review.md) and the shots are in `screenshots/before/` and `screenshots/after/`.

**Logos.** The order is `company.logoUrl`, then the same-origin `/logo/<domain>` proxy, then a deterministic monogram. The proxy tries logo.dev, then `https://www.google.com/s2/favicons?domain=<domain>&sz=128`, caching for 7 days; when no icon exists it returns the monogram SVG itself (`?name=`), so a tile is always exactly one `<img>` with a fixed size. `CompanyLogo` is stateless and renders the same on the server and inside client cards: no hooks, no effects, no hydration work, no browser 404s and no blurry favicons. Logos always sit on a white rounded tile with a hairline border.

## Keyboard

| Key | Action |
|---|---|
| `/` | Focus search |
| `j` / `k` (or ↑↓ in split view) | Move through jobs |
| `Enter` | Open the selected job |
| `s` | Save or unsave |
| `o` | Open the apply link |
| `Esc` | Close the preview |
| `?` | Toggle the keyboard-shortcuts popover on `/jobs` |
| `⌘K` / `Ctrl+K` | Command palette (search, presets, companies, pages, theme) |

## Performance

These choices were measured with Lighthouse 12 mobile (the full before/after is in `docs/qa-report.md` §4 and §7):
- **Route-level data providers.** The root layout only mounts the theme, the saved-store rehydrate and an on-demand toaster. React Query and nuqs live in `components/data-providers.tsx` and mount only on `/jobs`, presets, `/companies`, company pages and the lazy command palette, so the home route ships neither.
- **Nothing heavy on first paint.** `sonner` + `<Toaster/>` load on the first `notify()`; the report dialog, vaul sheets, cmdk and smart-submit are dynamic imports; live SSE subscriptions wait for `requestIdleCallback` (`lib/idle.ts`); non-card links use `prefetch={false}`.
- **No animation library on the home feed.** New "Just posted" rows use a CSS keyframe and a tiny Web Animations API FLIP pass instead of `motion/react` (48 KB).
- **One web font.** Geist Sans is subset to 36 KB and preloaded with a size-adjusted Arial fallback (CLS 0). Numbers use the system monospace stack; Geist Mono sat on the critical path of every text LCP without ever being the LCP element.
- **Stateless logos.** `CompanyLogo` is a single `<img>` to `/logo/<domain>?name=…`; the proxy bakes the monogram when there is no icon.
- Turbopack chunk merging is enabled (`experimental.turbopackChunking`).
- CSS is *not* inlined: Next would duplicate it in the RSC payload.

See `docs/qa-report.md` §7 for the numbers and the remaining gap.
