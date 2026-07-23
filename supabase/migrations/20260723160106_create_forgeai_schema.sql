/*
# ForgeAI — Core Schema

Creates the full data model for the AI Brand Operating System.

## Tables
- `businesses` — each brand/workspace a user creates (owner-scoped)
- `brand_dna` — AI-generated strategy (mission, vision, values, SWOT, etc.)
- `brand_identity` — visual identity (logo concepts, palette, typography)
- `marketing_assets` — social posts, captions, content calendar entries
- `website_projects` — AI-generated website pages + SEO data
- `toolkit_documents` — invoices, quotes, business cards, pitch decks
- `ai_conversations` — chat history with each AI specialist
- `growth_scores` — brand/marketing/SEO/consistency scores + tasks/goals

## Security
- RLS enabled on every table.
- All tables are owner-scoped via `user_id` (directly or through `businesses`).
- Owner columns default to `auth.uid()` so client inserts that omit `user_id` succeed.
- Child tables scoped through `businesses.user_id` ownership check.
*/

-- Businesses
CREATE TABLE IF NOT EXISTS businesses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  name text NOT NULL,
  industry text,
  country text,
  budget text,
  positioning text,
  channel text,
  competitors text[] DEFAULT '{}',
  goals text[] DEFAULT '{}',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);
ALTER TABLE businesses ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_businesses" ON businesses;
CREATE POLICY "select_own_businesses" ON businesses FOR SELECT
  TO authenticated USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "insert_own_businesses" ON businesses;
CREATE POLICY "insert_own_businesses" ON businesses FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "update_own_businesses" ON businesses;
CREATE POLICY "update_own_businesses" ON businesses FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "delete_own_businesses" ON businesses;
CREATE POLICY "delete_own_businesses" ON businesses FOR DELETE
  TO authenticated USING (auth.uid() = user_id);

-- Brand DNA
CREATE TABLE IF NOT EXISTS brand_dna (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  business_id uuid NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  mission text,
  vision text,
  values text[] DEFAULT '{}',
  target_audience text,
  customer_persona jsonb,
  brand_voice text,
  brand_personality text[] DEFAULT '{}',
  usp text,
  competitor_analysis jsonb,
  positioning text,
  swot jsonb,
  business_summary text,
  created_at timestamptz DEFAULT now()
);
ALTER TABLE brand_dna ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_brand_dna" ON brand_dna;
CREATE POLICY "select_own_brand_dna" ON brand_dna FOR SELECT
  TO authenticated USING (
    EXISTS (SELECT 1 FROM businesses WHERE businesses.id = brand_dna.business_id AND businesses.user_id = auth.uid())
  );
DROP POLICY IF EXISTS "insert_own_brand_dna" ON brand_dna;
CREATE POLICY "insert_own_brand_dna" ON brand_dna FOR INSERT
  TO authenticated WITH CHECK (
    EXISTS (SELECT 1 FROM businesses WHERE businesses.id = brand_dna.business_id AND businesses.user_id = auth.uid())
  );
DROP POLICY IF EXISTS "update_own_brand_dna" ON brand_dna;
CREATE POLICY "update_own_brand_dna" ON brand_dna FOR UPDATE
  TO authenticated USING (
    EXISTS (SELECT 1 FROM businesses WHERE businesses.id = brand_dna.business_id AND businesses.user_id = auth.uid())
  ) WITH CHECK (
    EXISTS (SELECT 1 FROM businesses WHERE businesses.id = brand_dna.business_id AND businesses.user_id = auth.uid())
  );
DROP POLICY IF EXISTS "delete_own_brand_dna" ON brand_dna;
CREATE POLICY "delete_own_brand_dna" ON brand_dna FOR DELETE
  TO authenticated USING (
    EXISTS (SELECT 1 FROM businesses WHERE businesses.id = brand_dna.business_id AND businesses.user_id = auth.uid())
  );

-- Brand Identity
CREATE TABLE IF NOT EXISTS brand_identity (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  business_id uuid NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  logo_concepts jsonb,
  typography jsonb,
  color_palette text[] DEFAULT '{}',
  icon_style text,
  illustration_style text,
  photography_direction text,
  brand_patterns text,
  visual_language text,
  brand_guidelines text,
  created_at timestamptz DEFAULT now()
);
ALTER TABLE brand_identity ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_brand_identity" ON brand_identity;
CREATE POLICY "select_own_brand_identity" ON brand_identity FOR SELECT
  TO authenticated USING (
    EXISTS (SELECT 1 FROM businesses WHERE businesses.id = brand_identity.business_id AND businesses.user_id = auth.uid())
  );
DROP POLICY IF EXISTS "insert_own_brand_identity" ON brand_identity;
CREATE POLICY "insert_own_brand_identity" ON brand_identity FOR INSERT
  TO authenticated WITH CHECK (
    EXISTS (SELECT 1 FROM businesses WHERE businesses.id = brand_identity.business_id AND businesses.user_id = auth.uid())
  );
DROP POLICY IF EXISTS "update_own_brand_identity" ON brand_identity;
CREATE POLICY "update_own_brand_identity" ON brand_identity FOR UPDATE
  TO authenticated USING (
    EXISTS (SELECT 1 FROM businesses WHERE businesses.id = brand_identity.business_id AND businesses.user_id = auth.uid())
  ) WITH CHECK (
    EXISTS (SELECT 1 FROM businesses WHERE businesses.id = brand_identity.business_id AND businesses.user_id = auth.uid())
  );
DROP POLICY IF EXISTS "delete_own_brand_identity" ON brand_identity;
CREATE POLICY "delete_own_brand_identity" ON brand_identity FOR DELETE
  TO authenticated USING (
    EXISTS (SELECT 1 FROM businesses WHERE businesses.id = brand_identity.business_id AND businesses.user_id = auth.uid())
  );

-- Marketing Assets
CREATE TABLE IF NOT EXISTS marketing_assets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  business_id uuid NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  platform text NOT NULL,
  content_type text NOT NULL,
  caption text,
  hashtags text[] DEFAULT '{}',
  visual_description text,
  scheduled_date date,
  status text DEFAULT 'draft',
  created_at timestamptz DEFAULT now()
);
ALTER TABLE marketing_assets ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_marketing" ON marketing_assets;
CREATE POLICY "select_own_marketing" ON marketing_assets FOR SELECT
  TO authenticated USING (
    EXISTS (SELECT 1 FROM businesses WHERE businesses.id = marketing_assets.business_id AND businesses.user_id = auth.uid())
  );
DROP POLICY IF EXISTS "insert_own_marketing" ON marketing_assets;
CREATE POLICY "insert_own_marketing" ON marketing_assets FOR INSERT
  TO authenticated WITH CHECK (
    EXISTS (SELECT 1 FROM businesses WHERE businesses.id = marketing_assets.business_id AND businesses.user_id = auth.uid())
  );
DROP POLICY IF EXISTS "update_own_marketing" ON marketing_assets;
CREATE POLICY "update_own_marketing" ON marketing_assets FOR UPDATE
  TO authenticated USING (
    EXISTS (SELECT 1 FROM businesses WHERE businesses.id = marketing_assets.business_id AND businesses.user_id = auth.uid())
  ) WITH CHECK (
    EXISTS (SELECT 1 FROM businesses WHERE businesses.id = marketing_assets.business_id AND businesses.user_id = auth.uid())
  );
DROP POLICY IF EXISTS "delete_own_marketing" ON marketing_assets;
CREATE POLICY "delete_own_marketing" ON marketing_assets FOR DELETE
  TO authenticated USING (
    EXISTS (SELECT 1 FROM businesses WHERE businesses.id = marketing_assets.business_id AND businesses.user_id = auth.uid())
  );

-- Website Projects
CREATE TABLE IF NOT EXISTS website_projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  business_id uuid NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  name text NOT NULL,
  pages text[] DEFAULT '{}',
  seo_data jsonb,
  html_content text,
  status text DEFAULT 'draft',
  created_at timestamptz DEFAULT now()
);
ALTER TABLE website_projects ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_websites" ON website_projects;
CREATE POLICY "select_own_websites" ON website_projects FOR SELECT
  TO authenticated USING (
    EXISTS (SELECT 1 FROM businesses WHERE businesses.id = website_projects.business_id AND businesses.user_id = auth.uid())
  );
DROP POLICY IF EXISTS "insert_own_websites" ON website_projects;
CREATE POLICY "insert_own_websites" ON website_projects FOR INSERT
  TO authenticated WITH CHECK (
    EXISTS (SELECT 1 FROM businesses WHERE businesses.id = website_projects.business_id AND businesses.user_id = auth.uid())
  );
DROP POLICY IF EXISTS "update_own_websites" ON website_projects;
CREATE POLICY "update_own_websites" ON website_projects FOR UPDATE
  TO authenticated USING (
    EXISTS (SELECT 1 FROM businesses WHERE businesses.id = website_projects.business_id AND businesses.user_id = auth.uid())
  ) WITH CHECK (
    EXISTS (SELECT 1 FROM businesses WHERE businesses.id = website_projects.business_id AND businesses.user_id = auth.uid())
  );
DROP POLICY IF EXISTS "delete_own_websites" ON website_projects;
CREATE POLICY "delete_own_websites" ON website_projects FOR DELETE
  TO authenticated USING (
    EXISTS (SELECT 1 FROM businesses WHERE businesses.id = website_projects.business_id AND businesses.user_id = auth.uid())
  );

-- Toolkit Documents
CREATE TABLE IF NOT EXISTS toolkit_documents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  business_id uuid NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  doc_type text NOT NULL,
  title text NOT NULL,
  data jsonb,
  created_at timestamptz DEFAULT now()
);
ALTER TABLE toolkit_documents ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_toolkit" ON toolkit_documents;
CREATE POLICY "select_own_toolkit" ON toolkit_documents FOR SELECT
  TO authenticated USING (
    EXISTS (SELECT 1 FROM businesses WHERE businesses.id = toolkit_documents.business_id AND businesses.user_id = auth.uid())
  );
DROP POLICY IF EXISTS "insert_own_toolkit" ON toolkit_documents;
CREATE POLICY "insert_own_toolkit" ON toolkit_documents FOR INSERT
  TO authenticated WITH CHECK (
    EXISTS (SELECT 1 FROM businesses WHERE businesses.id = toolkit_documents.business_id AND businesses.user_id = auth.uid())
  );
DROP POLICY IF EXISTS "update_own_toolkit" ON toolkit_documents;
CREATE POLICY "update_own_toolkit" ON toolkit_documents FOR UPDATE
  TO authenticated USING (
    EXISTS (SELECT 1 FROM businesses WHERE businesses.id = toolkit_documents.business_id AND businesses.user_id = auth.uid())
  ) WITH CHECK (
    EXISTS (SELECT 1 FROM businesses WHERE businesses.id = toolkit_documents.business_id AND businesses.user_id = auth.uid())
  );
DROP POLICY IF EXISTS "delete_own_toolkit" ON toolkit_documents;
CREATE POLICY "delete_own_toolkit" ON toolkit_documents FOR DELETE
  TO authenticated USING (
    EXISTS (SELECT 1 FROM businesses WHERE businesses.id = toolkit_documents.business_id AND businesses.user_id = auth.uid())
  );

-- AI Conversations
CREATE TABLE IF NOT EXISTS ai_conversations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  business_id uuid REFERENCES businesses(id) ON DELETE CASCADE,
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  specialist text NOT NULL,
  messages jsonb DEFAULT '[]',
  agency_mode boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);
ALTER TABLE ai_conversations ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_conversations" ON ai_conversations;
CREATE POLICY "select_own_conversations" ON ai_conversations FOR SELECT
  TO authenticated USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "insert_own_conversations" ON ai_conversations;
CREATE POLICY "insert_own_conversations" ON ai_conversations FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "update_own_conversations" ON ai_conversations;
CREATE POLICY "update_own_conversations" ON ai_conversations FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "delete_own_conversations" ON ai_conversations;
CREATE POLICY "delete_own_conversations" ON ai_conversations FOR DELETE
  TO authenticated USING (auth.uid() = user_id);

-- Growth Scores
CREATE TABLE IF NOT EXISTS growth_scores (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  business_id uuid NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  brand_score integer DEFAULT 0,
  marketing_score integer DEFAULT 0,
  seo_score integer DEFAULT 0,
  consistency_score integer DEFAULT 0,
  weekly_tasks jsonb DEFAULT '[]',
  monthly_goals jsonb DEFAULT '[]',
  created_at timestamptz DEFAULT now()
);
ALTER TABLE growth_scores ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_scores" ON growth_scores;
CREATE POLICY "select_own_scores" ON growth_scores FOR SELECT
  TO authenticated USING (
    EXISTS (SELECT 1 FROM businesses WHERE businesses.id = growth_scores.business_id AND businesses.user_id = auth.uid())
  );
DROP POLICY IF EXISTS "insert_own_scores" ON growth_scores;
CREATE POLICY "insert_own_scores" ON growth_scores FOR INSERT
  TO authenticated WITH CHECK (
    EXISTS (SELECT 1 FROM businesses WHERE businesses.id = growth_scores.business_id AND businesses.user_id = auth.uid())
  );
DROP POLICY IF EXISTS "update_own_scores" ON growth_scores;
CREATE POLICY "update_own_scores" ON growth_scores FOR UPDATE
  TO authenticated USING (
    EXISTS (SELECT 1 FROM businesses WHERE businesses.id = growth_scores.business_id AND businesses.user_id = auth.uid())
  ) WITH CHECK (
    EXISTS (SELECT 1 FROM businesses WHERE businesses.id = growth_scores.business_id AND businesses.user_id = auth.uid())
  );
DROP POLICY IF EXISTS "delete_own_scores" ON growth_scores;
CREATE POLICY "delete_own_scores" ON growth_scores FOR DELETE
  TO authenticated USING (
    EXISTS (SELECT 1 FROM businesses WHERE businesses.id = growth_scores.business_id AND businesses.user_id = auth.uid())
  );

-- Indexes
CREATE INDEX IF NOT EXISTS idx_businesses_user_id ON businesses(user_id);
CREATE INDEX IF NOT EXISTS idx_brand_dna_business_id ON brand_dna(business_id);
CREATE INDEX IF NOT EXISTS idx_brand_identity_business_id ON brand_identity(business_id);
CREATE INDEX IF NOT EXISTS idx_marketing_business_id ON marketing_assets(business_id);
CREATE INDEX IF NOT EXISTS idx_websites_business_id ON website_projects(business_id);
CREATE INDEX IF NOT EXISTS idx_toolkit_business_id ON toolkit_documents(business_id);
CREATE INDEX IF NOT EXISTS idx_conversations_user_id ON ai_conversations(user_id);
CREATE INDEX IF NOT EXISTS idx_scores_business_id ON growth_scores(business_id);
