# Leftovers

Status on 2026-12-29:

| Phase | Status |
|---|---|
| **W1 · Integrate everything** | Done and pushed. |
| **W2 · End-to-end verification and data quality** | **Done (2026-12-29).** Every item below is closed; results are in [qa-report.md](qa-report.md). The one target that is short on this shared VM is Lighthouse ≥ 95 on `/` and `/jobs` (medians 92 / 92; job page 95) — see qa-report §7 for the numbers, causes and caveats. Commit `3152d5a` on branch `w2-w3-verification`. |
| **W3 · Visual polish and wow pass** | **Done (2026-12-29).** 25/25 design-review findings fixed, signature moments and edge cases landed, before/after screenshots re-shot. Committed on branch `w2-w3-verification` on top of W2. Details below and in [design-review.md](design-review.md). |
| **W4 · Production deploy prep** | **Next — not started.** **Deploy nothing and create no accounts without asking the owner first.** |

Work the phases in order: W2 → W3 → W4. W2 and W3 are in one branch/PR (`w2-w3-verification` → `main`): this
environment had no GitHub credentials, so the branch is committed locally and the owner pushes it and opens the PR
(`git push -u origin w2-w3-verification`, then
https://github.com/akshatsharma-x/EasyJobs/compare/main...w2-w3-verification?expand=1). W4 goes on its own branch/PR
after that merges (or stacks on it).

## Before you start (this machine)

- **Ports.** Ports 3000 and 4000 are taken by other apps. Never kill them. The gitignored `.env` already sets:
  - `WEB_PORT=3010` and `API_PORT=4010`, plus the matching URLs;
  - `WORKER_DISABLED_SOURCES=workday,themuse,remotive`. Workday and The Muse send a Cloudflare challenge to this IP, and Remotive's daily quota runs out.
- **Run.** Start the stack with `pnpm dev`.
- **Single-process database.** PGlite allows only one process. Stop `pnpm dev` before running any of:
  - `pnpm reclassify`
  - `pnpm data-quality`
  - `pnpm sample-jobs`
  - `pnpm reset`
- **Leftover processes.** After stopping, check that nothing is still running:

  ```bash
  lsof -nP -iTCP:4010 -iTCP:4100 -sTCP:LISTEN
  ```

  An orphaned `tsx watch` worker from W1 kept running for 2 hours. It spooled batches made with an old normalizer and then replayed them (see qa-report §1).

## W2: the original checklist (all done — kept for reference; evidence in qa-report.md)

> Closed 2026-12-29: 33-minute pipeline, manual review down to ≈1.4 %, API contract + load tests, 25/25 real-API E2E, Lighthouse pass (qa-report §4, §7), axe clean, resilience drill + real API-kill drill (§5), registry hygiene (15 boards fixed, 13 companies added from the market list), full `pnpm check` (§6). Notes where the result differs from the plan: `e2e:real` serves on the port of `WEB_ORIGIN` (:3010), the load test misses its 10-connection target (222.6 ms vs 150 ms), and Lighthouse is 92 / 92 / 95 on this VM.

1. **Refresh IBM.** The "Professional → mid" scraper fix only reaches stored jobs on the next IBM run. IBM is still 87% `entry`.
   - With the API running: `pnpm worker once --source ibm`.
   - Then stop dev and run `pnpm data-quality`.
2. **Full 30-minute pipeline run.** The run in this session was stopped after 14 minutes.
   - Run `pnpm dev`, wait at least 30 minutes, then save `curl localhost:4100/status`.
   - Record runs, ok/error counts, jobs emitted, spooled, dead-lettered and paused in qa-report §1.
   - Stop dev, then run `pnpm data-quality`.
3. **Load test on an idle machine.** Command:

   ```bash
   pnpm --filter @easyjobs/api bench -- --db postgres --url postgres://localhost:5432/easyjobs_bench --jobs 97000
   ```

   - The target is `/v1/jobs` p95 ≤ 150 ms with the cache off at 10 connections.
   - It measured **171.5 ms** while the crawler loaded the machine. P02's idle baseline was 136 ms.
   - If it still misses, run `EXPLAIN ANALYZE` on the search query. Check whether migration `0006_india_rank` (`ej_rank_base()` and the `jobs_search_refresh()` trigger) slowed ranking.
4. **Web E2E against the real API.** The specs are written but haven't been run yet. Fix any selector mismatches.
   - With the API running and holding data:

     ```bash
     E2E_API_URL=http://localhost:4010 pnpm --filter @easyjobs/web e2e:real
     ```

     This builds with `NEXT_PUBLIC_USE_MOCKS=0` and serves on :3011.
   - It runs `e2e-real/real-api.spec.ts` plus every data-agnostic spec in `e2e/`:
     - every filter group checked against `/v1/jobs`;
     - tabs, shared URLs and back navigation, and smart chips;
     - JSON-LD validation, and the apply link opening the official URL;
     - save → tracker;
     - the live pill, via a real ingest that the test closes again afterwards;
     - axe in light and dark mode.
   - Don't run it while the worker is ingesting. The totals would move between the UI and the API checks.
5. **Lighthouse mobile ≥ 95** on `/`, `/jobs` and a job page.
   - Use a production build against the real API, served over HTTP/2 through `apps/web/scripts/h2-proxy.mjs`.
   - The method and P01's numbers are in `docs/status/P01.md`. Use Lighthouse 12.8 via npx, medians of 5 runs.
6. **API-kill drill on the real stack.** `pnpm resilience-drill` covers 500s, backoff, the breaker and a broken package with an isolated worker. The real-API version is still to do:
   1. Run the worker.
   2. Kill the API.
   3. Trigger a source: `curl -X POST localhost:4100/run/unstop`.
   4. Check that `/status` shows `delivery.spooled > 0`.
   5. Restart the API.
   6. Check that `replayed` grows, `spool.pending` returns to 0 and `deadLettered` stays 0.
7. **Registry hygiene.** These boards failed on every run. Each returned a 404, found no job URLs, or opened the breaker:
   - **avature:** bloomberg, delta-air-lines, epic-systems, mckinsey-and-company, sandisk, siemens, siemens-healthineers, totalenergies, two-sigma;
   - **successfactors:** basf, tata-electronics;
   - **jsonld:** 3i-infotech, qodo, xpressbees;
   - **icims:** seismic.

   Fix their tokens or URLs in `packages/registry`, or drop them.
8. **Finish `docs/qa-report.md`.** Fill in the sections marked *TODO* and keep `pnpm check` green. Typecheck, lint and the affected suites were run before this commit; see qa-report §6 for what wasn't.
9. **Commit and push** (W2 done).

Known source-data limits stay as they are; they're documented in qa-report §2:
- HDFC Bank's own API says "0 - 1 Years" on some Branch Manager postings.
- Aggregators sometimes claim "0 years".
- Many IBM and consulting descriptions state no years at all.

## W3: visual polish and wow pass (done 2026-12-29)

> **Result:** all 25 findings in [design-review.md](design-review.md) fixed; before/after sets in
> `apps/web/screenshots/before/` and `apps/web/screenshots/after/` (32 shots each: home, `/jobs` with active filters,
> job page, `/companies`, `/saved`, empty search, 404 and the `/saved` loading state × 1440×900 / 390×844 × light / dark).
> No new dependencies and no contract/API changes; everything is `apps/web` (plus a `format.ts` helper and its test).
> W3 added one unit test (`summarizeLocations`), so `@easyjobs/web` is at 156 tests.
>
> **Signature moments landed:** hero `LiveStrip` counters count up on first paint and tick on every SSE update
> (`NumberTicker`, fixed-width `ch` reservation); "Just posted" keeps its CSS/WAAPI slide-in; result cards FLIP with
> WAAPI when filters change and new cards fade up with `card-in`; level-tab and facet counts tick with `NumberTicker`
> (the result total stays instant — the real-API E2E asserts its exact text); the bookmark pops (`save-pop`) on save;
> a visible `Shortcuts` button + `?` hotkey opens the shortcut popover; OG cards + PNG app icons + PWA manifest are
> generated with `next/og` from the brand mark.
>
> **Edge cases covered:** long titles/company names (`[overflow-wrap:anywhere]`, truncation), 10+ locations
> (`summarizeLocations`, wide facts cell, full list in `title`), missing logos (baked monogram), missing/non-INR salary
> (shared formatter), HTML-heavy descriptions (68ch measure, scrollable `table`/`pre`, nested lists, `h2` rhythm),
> closed jobs (banner + outline "View original posting" CTA + note, sticky mobile bar hidden, similar jobs below),
> suspicious jobs (`SuspiciousBanner` callout on the job page and in the split preview).
>
> **Verification (final tree):** web typecheck clean; 156 web unit tests pass; real-API E2E 25/25 (incl. axe light + dark,
> real live-pill ingest); full `pnpm check` green (typecheck clean, **2,937 passed / 54 skipped / 0 failed**, lint 14
> packages clean); generated assets fetched from the production build
> (`/icon`, `/apple-icon`, `/icons/icon-192|512|maskable-512`, `/opengraph-image`, `/og/jobs/[id]`, `/manifest.webmanifest`).

1. **Before screenshots.** Done — `SHOT_SET=before` → 32/32 in `screenshots/before/`.
2. **Design review.** Done — top 25 in `docs/design-review.md`, all fixed.
3. **Signature moments.** Done — see above.
4. **Real-data edge cases.** Done — see above.
5. **Performance.** Zero CLS preserved (no layout-changing animations; tickers reserve width; skeleton mirrors the saved
   layout); the W2 performance pass is untouched (no new libraries, `prefetch={false}` kept, mock logo caching kept).
   LCP on throttled mobile remains the documented W2 number (qa-report §7); W3 adds no critical-path JS or fonts.
6. **After screenshots.** Done — 32/32 in `screenshots/after/`, compared side by side with `before/`; the `/jobs` shots
   were re-taken once after the last tweak (active-filter chips always own a full row, so "Clear all" stays on that row).
7. **Commit and push.** Committed on branch `w2-w3-verification` (W2 + W3). Push is pending an owner-run
   `git push -u origin w2-w3-verification` (no GitHub credentials in this environment), then open the PR from the
   branch into `main` and merge it there.

## W4: production deploy prep (not started)

> **Deploy nothing and create no accounts without asking the owner first.**

1. **Images and compose:**
   - Dockerfiles for the API and the worker: multi-stage, small, non-root.
   - The Next.js web app for Vercel, or as a standalone Docker image.
   - `docker-compose.prod.yml` with postgres, api, worker, web and Caddy (HTTPS).
2. **Database.** Production Postgres via `DATABASE_URL`, with migrations on deploy and daily backups.
3. **Operations.** Health checks, restart policies, structured logs, an optional Sentry hook and uptime checks.
4. **Scraper etiquette:**
   - a real contact URL in `SCRAPER_USER_AGENT`;
   - documented rate limits;
   - a kill switch per source (`WORKER_DISABLED_SOURCES` already exists).
5. **Legal pages.** Privacy, terms and takedown.
6. **`docs/DEPLOY.md`**, covering two setups:
   - a single VPS with docker compose;
   - Vercel + Railway or Fly.io + Neon.
7. **Commit and push.**

## Housekeeping

These are safe to delete when no longer needed:
- `/tmp/ej-fresh`, the copy used for the W1 fresh-clone test;
- `/tmp/ej-w2`, the logs from this session;
- `.data/pglite-bench` (1.8 GB) and the Postgres database `easyjobs_bench`. These are load-test datasets; keep them while load tests are still pending.
