/*
# Add AI Memory and Activity History Tables

1. New Tables
- `ai_memory` — Per-business persistent memory store. Each row is a key-value
  pair (e.g. key="brand_voice", value="Warm and energetic"). The AI uses this
  table to recall business context across sessions without re-asking.
  Columns: id, business_id (FK→businesses), memory_key, memory_value, category,
  created_at, updated_at.
- `activity_history` — Unified timeline of every action across all AI
  specialists and modules. Each row records: the specialist/module, a short
  summary, the conversation ID (optional), status, pinned flag, and timestamps.
  Columns: id, user_id (FK→auth.users), business_id (FK→businesses, nullable),
  module, specialist, summary, status, conversation_id, pinned, created_at.

2. Security
- RLS enabled on both tables.
- `ai_memory` is owner-scoped through businesses.user_id.
- `activity_history` is owner-scoped directly via user_id (defaults to auth.uid()).
- Four CRUD policies per table (select/insert/update/delete), scoped to authenticated.

3. Indexes
- idx_ai_memory_business_id on ai_memory(business_id)
- idx_activity_history_user_id on activity_history(user_id)
- idx_activity_history_business_id on activity_history(business_id)
- idx_activity_history_created_at on activity_history(created_at DESC)
*/

-- AI Memory table
CREATE TABLE IF NOT EXISTS ai_memory (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  business_id uuid NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  memory_key text NOT NULL,
  memory_value text,
  category text DEFAULT 'general',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(business_id, memory_key)
);
ALTER TABLE ai_memory ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_ai_memory" ON ai_memory;
CREATE POLICY "select_own_ai_memory" ON ai_memory FOR SELECT
  TO authenticated USING (
    EXISTS (SELECT 1 FROM businesses WHERE businesses.id = ai_memory.business_id AND businesses.user_id = auth.uid())
  );
DROP POLICY IF EXISTS "insert_own_ai_memory" ON ai_memory;
CREATE POLICY "insert_own_ai_memory" ON ai_memory FOR INSERT
  TO authenticated WITH CHECK (
    EXISTS (SELECT 1 FROM businesses WHERE businesses.id = ai_memory.business_id AND businesses.user_id = auth.uid())
  );
DROP POLICY IF EXISTS "update_own_ai_memory" ON ai_memory;
CREATE POLICY "update_own_ai_memory" ON ai_memory FOR UPDATE
  TO authenticated USING (
    EXISTS (SELECT 1 FROM businesses WHERE businesses.id = ai_memory.business_id AND businesses.user_id = auth.uid())
  ) WITH CHECK (
    EXISTS (SELECT 1 FROM businesses WHERE businesses.id = ai_memory.business_id AND businesses.user_id = auth.uid())
  );
DROP POLICY IF EXISTS "delete_own_ai_memory" ON ai_memory;
CREATE POLICY "delete_own_ai_memory" ON ai_memory FOR DELETE
  TO authenticated USING (
    EXISTS (SELECT 1 FROM businesses WHERE businesses.id = ai_memory.business_id AND businesses.user_id = auth.uid())
  );

-- Activity History table
CREATE TABLE IF NOT EXISTS activity_history (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  business_id uuid REFERENCES businesses(id) ON DELETE SET NULL,
  module text NOT NULL,
  specialist text,
  summary text NOT NULL,
  status text DEFAULT 'completed',
  conversation_id uuid,
  pinned boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);
ALTER TABLE activity_history ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_activity" ON activity_history;
CREATE POLICY "select_own_activity" ON activity_history FOR SELECT
  TO authenticated USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "insert_own_activity" ON activity_history;
CREATE POLICY "insert_own_activity" ON activity_history FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "update_own_activity" ON activity_history;
CREATE POLICY "update_own_activity" ON activity_history FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "delete_own_activity" ON activity_history;
CREATE POLICY "delete_own_activity" ON activity_history FOR DELETE
  TO authenticated USING (auth.uid() = user_id);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_ai_memory_business_id ON ai_memory(business_id);
CREATE INDEX IF NOT EXISTS idx_activity_history_user_id ON activity_history(user_id);
CREATE INDEX IF NOT EXISTS idx_activity_history_business_id ON activity_history(business_id);
CREATE INDEX IF NOT EXISTS idx_activity_history_created_at ON activity_history(created_at DESC);
