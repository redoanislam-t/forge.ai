'use client';

import { supabase } from '@/lib/supabase';
import type { ActivityHistory } from '@/types/database';

export async function logActivity(params: {
  userId: string;
  businessId?: string | null;
  module: string;
  specialist?: string | null;
  summary: string;
  status?: string;
  conversationId?: string | null;
  pinned?: boolean;
}): Promise<void> {
  const { error } = await supabase.from('activity_history').insert({
    user_id: params.userId,
    business_id: params.businessId || null,
    module: params.module,
    specialist: params.specialist || null,
    summary: params.summary,
    status: params.status || 'completed',
    conversation_id: params.conversationId || null,
    pinned: params.pinned || false,
  });
  if (error) console.error('Failed to log activity:', error.message);
}

export async function getActivityHistory(
  userId: string,
  options?: { limit?: number; module?: string; specialist?: string }
): Promise<ActivityHistory[]> {
  let query = supabase
    .from('activity_history')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  if (options?.limit) query = query.limit(options.limit);
  if (options?.module) query = query.eq('module', options.module);
  if (options?.specialist) query = query.eq('specialist', options.specialist);

  const { data, error } = await query;
  if (error) return [];
  return (data as ActivityHistory[]) || [];
}

export async function togglePin(activityId: string, pinned: boolean): Promise<void> {
  await supabase.from('activity_history').update({ pinned }).eq('id', activityId);
}

export async function deleteActivity(activityId: string): Promise<void> {
  await supabase.from('activity_history').delete().eq('id', activityId);
}
