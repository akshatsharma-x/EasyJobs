-- Custom migration: state/province filter derived from `locations` (country was already stored).
-- Backfills existing rows from their location JSON and indexes the new column for array filtering.
ALTER TABLE "jobs" ADD COLUMN "states" text[] DEFAULT '{}'::text[] NOT NULL;
--> statement-breakpoint
UPDATE jobs j SET
  countries = COALESCE((
    SELECT array_agg(DISTINCT upper(btrim(l->>'country')))
    FROM jsonb_array_elements(j.locations) l
    WHERE btrim(COALESCE(l->>'country', '')) ~ '^[A-Za-z]{2}$'
  ), '{}'::text[]),
  states = COALESCE((
    SELECT array_agg(DISTINCT btrim(l->>'state') ORDER BY btrim(l->>'state'))
    FROM jsonb_array_elements(j.locations) l
    WHERE btrim(COALESCE(l->>'state', '')) <> ''
  ), '{}'::text[]);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "jobs_states_idx" ON "jobs" USING gin ("states");
