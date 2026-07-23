/*
# Remove Marketing and Website Tables

These modules have been removed from the application.
This migration drops the associated tables and their indexes.

1. Tables Removed
- `marketing_assets` — social posts, content calendar (module removed)
- `website_projects` — AI-generated website pages (module removed)

2. Safety
- Tables are dropped with CASCADE to remove dependent indexes/constraints.
- RLS policies are automatically dropped with the tables.
- This is a intentional removal of unused modules per product decision.
*/

DROP TABLE IF EXISTS marketing_assets CASCADE;
DROP TABLE IF EXISTS website_projects CASCADE;
