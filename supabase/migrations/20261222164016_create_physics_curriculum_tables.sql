/*
# Create the Physics curriculum tables (SLO catalog, independent of the app)

1. Plain-English explanation
   - Stores the official Grade XI (HSSC-I) Physics SLO catalog, domains, cognitive levels, summative/formative split,
     and examinability flags extracted from the National Curriculum 2022-23 assessment framework.
   - This is reference/catalog data only. It is NOT wired into the app's screens or sample quiz yet.

2. New Tables
   - `physics_domains`
     - `id` (uuid, primary key)
     - `code` (text, unique) - short domain code from the framework (e.g. "K", "U", "A")
     - `name` (text, unique) - human-readable domain name
     - `description` (what this domain covers)
   - `physics_slos`
     - `id` (uuid, primary key)
     - `slo_code` (text, unique) - the code printed in the framework, preserved verbatim
     - `domain_id` (uuid, references physics_domains.id)
     - `description` (text) - full SLO wording from the framework
     - `assessment_type` (text) - "Summative" or "Formative"
     - `cognitive_level` (text) - "Knowledge", "Understanding" or "Application"
     - `examinable` (boolean) - whether it appears in the final written exam
     - `notes` (text) - restrictions / OCR / discrepancy notes, null when none
     - `source_ref` (text) - page/section reference in the framework document
   - `slo_review_flags`
     - `id` (uuid, primary key)
     - `slo_id` (uuid, references physics_slos.id, ON DELETE CASCADE)
     - `flag_type` (text) - "duplicate_code", "inconsistent_code", "ocr_artifact", "ambiguous", "missing_info"
     - `detail` (text) - the discrepancy description, preserved verbatim where possible
     - `created_at` (timestamp)

3. Security
   - Enable RLS on all three tables.
   - Grant SELECT to anon + authenticated so the Data API can reach them.
   - Writes are manual (via privileged tooling) only; no INSERT/UPDATE/DELETE policies for client roles.
   - Read-only public catalog data; no user-owned rows.
*/

CREATE TABLE IF NOT EXISTS physics_domains (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  code text UNIQUE NOT NULL,
  name text UNIQUE NOT NULL,
  description text,
  display_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS physics_slos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slo_code text UNIQUE NOT NULL,
  domain_id uuid NOT NULL REFERENCES physics_domains(id),
  description text NOT NULL,
  assessment_type text NOT NULL CHECK (assessment_type IN ('Summative','Formative')),
  cognitive_level text NOT NULL CHECK (cognitive_level IN ('Knowledge','Understanding','Application')),
  examinable boolean NOT NULL DEFAULT true,
  notes text,
  source_ref text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS slo_review_flags (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slo_id uuid REFERENCES physics_slos(id) ON DELETE CASCADE,
  flag_type text NOT NULL CHECK (flag_type IN ('duplicate_code','inconsistent_code','ocr_artifact','ambiguous','missing_info')),
  detail text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE physics_domains ENABLE ROW LEVEL SECURITY;
ALTER TABLE physics_slos ENABLE ROW LEVEL SECURITY;
ALTER TABLE slo_review_flags ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON physics_domains, physics_slos, slo_review_flags TO anon, authenticated;

DROP POLICY IF EXISTS "Public can read domains" ON physics_domains;
CREATE POLICY "Public can read domains"
ON physics_domains FOR SELECT
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Public can read slos" ON physics_slos;
CREATE POLICY "Public can read slos"
ON physics_slos FOR SELECT
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Public can read review flags" ON slo_review_flags;
CREATE POLICY "Public can read review flags"
ON slo_review_flags FOR SELECT
TO anon, authenticated USING (true);