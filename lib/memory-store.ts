'use client';

import { supabase } from '@/lib/supabase';
import type { Business, AIMemory } from '@/types/database';

export interface MemoryEntry {
  key: string;
  value: string;
  category: string;
}

const DEFAULT_MEMORY_KEYS = [
  { key: 'business_name', category: 'business' },
  { key: 'industry', category: 'business' },
  { key: 'country', category: 'business' },
  { key: 'positioning', category: 'business' },
  { key: 'channel', category: 'business' },
  { key: 'budget', category: 'business' },
  { key: 'competitors', category: 'business' },
  { key: 'goals', category: 'business' },
  { key: 'mission', category: 'strategy' },
  { key: 'vision', category: 'strategy' },
  { key: 'brand_voice', category: 'strategy' },
  { key: 'brand_personality', category: 'strategy' },
  { key: 'usp', category: 'strategy' },
  { key: 'positioning_statement', category: 'strategy' },
  { key: 'target_audience', category: 'strategy' },
  { key: 'customer_persona', category: 'strategy' },
  { key: 'logo_concepts', category: 'identity' },
  { key: 'color_palette', category: 'identity' },
  { key: 'typography', category: 'identity' },
  { key: 'icon_style', category: 'identity' },
  { key: 'visual_language', category: 'identity' },
  { key: 'brand_guidelines', category: 'identity' },
  { key: 'swot', category: 'strategy' },
  { key: 'competitor_analysis', category: 'strategy' },
];

export async function loadMemory(businessId: string): Promise<Map<string, string>> {
  const { data, error } = await supabase
    .from('ai_memory')
    .select('*')
    .eq('business_id', businessId);

  if (error) return new Map();

  const map = new Map<string, string>();
  for (const row of (data as AIMemory[]) || []) {
    map.set(row.memory_key, row.memory_value || '');
  }
  return map;
}

export async function saveMemoryEntry(
  businessId: string,
  key: string,
  value: string,
  category: string = 'general'
): Promise<void> {
  const { error } = await supabase
    .from('ai_memory')
    .upsert(
      { business_id: businessId, memory_key: key, memory_value: value, category },
      { onConflict: 'business_id,memory_key' }
    );
  if (error) console.error('Failed to save memory entry:', key, error.message);
}

export async function saveBusinessMemory(business: Business): Promise<void> {
  await saveMemoryEntry(business.id, 'business_name', business.name, 'business');
  if (business.industry) await saveMemoryEntry(business.id, 'industry', business.industry, 'business');
  if (business.country) await saveMemoryEntry(business.id, 'country', business.country, 'business');
  if (business.positioning) await saveMemoryEntry(business.id, 'positioning', business.positioning, 'business');
  if (business.channel) await saveMemoryEntry(business.id, 'channel', business.channel, 'business');
  if (business.budget) await saveMemoryEntry(business.id, 'budget', business.budget, 'business');
  if (business.competitors && business.competitors.length > 0)
    await saveMemoryEntry(business.id, 'competitors', business.competitors.join(', '), 'business');
  if (business.goals && business.goals.length > 0)
    await saveMemoryEntry(business.id, 'goals', business.goals.join(', '), 'business');
}

export async function deleteMemoryEntry(businessId: string, key: string): Promise<void> {
  await supabase.from('ai_memory').delete().eq('business_id', businessId).eq('memory_key', key);
}

export async function exportMemory(businessId: string): Promise<string> {
  const { data } = await supabase.from('ai_memory').select('*').eq('business_id', businessId);
  return JSON.stringify(data, null, 2);
}

export function buildContextString(memory: Map<string, string>): string {
  const parts: string[] = [];
  const known = new Set<string>();

  memory.forEach((value, key) => {
    if (value && value.trim()) {
      parts.push(key.replace(/_/g, ' ') + ': ' + value);
      known.add(key);
    }
  });

  return parts.length > 0
    ? `Here is what you already know about this business:\n${parts.join('\n')}\n\nUse this information. Never ask for details you already have. Tailor all advice to this specific business.`
    : '';
}

export { DEFAULT_MEMORY_KEYS };
