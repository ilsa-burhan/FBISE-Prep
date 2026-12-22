/*
# Allow verbatim combined cognitive levels and PBA assessment rows

1. Plain-English explanation
   - The framework often lists combined cognitive levels such as "Knowledge + Understanding + Application",
     and the practical domain lists "Formative for PBA". The original strict one-word checks rejected these
     verbatim values. This change removes those two restrictive rules so data is stored exactly as printed
     in the official document (no silent correction).

2. Modified tables
   - `physics_slos`: dropped the CHECK constraints on `assessment_type` and `cognitive_level`.

3. Security
   - No security changes; read policies unchanged.
*/

ALTER TABLE physics_slos DROP CONSTRAINT IF EXISTS physics_slos_assessment_type_check;
ALTER TABLE physics_slos DROP CONSTRAINT IF EXISTS physics_slos_cognitive_level_check;