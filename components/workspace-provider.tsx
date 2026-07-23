'use client';

import { createContext, useContext, useEffect, useState, ReactNode, useCallback } from 'react';
import { useAuth } from '@/components/auth-provider';
import { supabase } from '@/lib/supabase';
import { saveBusinessMemory } from '@/lib/memory-store';
import type { Business } from '@/types/database';

interface WorkspaceContextValue {
  businesses: Business[];
  currentBusiness: Business | null;
  loading: boolean;
  setCurrentBusinessId: (id: string) => void;
  refresh: () => void;
  createBusiness: (data: Partial<Business>) => Promise<Business | null>;
}

const WorkspaceContext = createContext<WorkspaceContextValue>({
  businesses: [],
  currentBusiness: null,
  loading: true,
  setCurrentBusinessId: () => {},
  refresh: () => {},
  createBusiness: async () => null,
});

export function WorkspaceProvider({ children }: { children: ReactNode }) {
  const { session } = useAuth();
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [currentBusiness, setCurrentBusiness] = useState<Business | null>(null);
  const [loading, setLoading] = useState(true);

  const loadBusinesses = useCallback(async () => {
    if (!session?.user?.id) {
      setLoading(false);
      return;
    }
    const { data, error } = await supabase
      .from('businesses')
      .select('*')
      .eq('user_id', session.user.id)
      .order('created_at', { ascending: false });

    if (error) {
      setLoading(false);
      return;
    }

    setBusinesses(data || []);

    const stored = typeof window !== 'undefined' ? localStorage.getItem('forgeai-current-business') : null;
    if (data && data.length > 0) {
      const found = stored ? data.find((b) => b.id === stored) : null;
      setCurrentBusiness(found || data[0]);
    }
    setLoading(false);
  }, [session?.user?.id]);

  useEffect(() => {
    loadBusinesses();
  }, [loadBusinesses]);

  const setCurrentBusinessId = (id: string) => {
    const biz = businesses.find((b) => b.id === id);
    if (biz) {
      setCurrentBusiness(biz);
      if (typeof window !== 'undefined') {
        localStorage.setItem('forgeai-current-business', id);
      }
      saveBusinessMemory(biz);
    }
  };

  const refresh = () => loadBusinesses();

  const createBusiness = async (data: Partial<Business>) => {
    if (!session?.user?.id) return null;
    const { data: biz, error } = await supabase
      .from('businesses')
      .insert({
        user_id: session.user.id,
        name: data.name || 'Untitled Business',
        industry: data.industry || null,
        country: data.country || null,
        positioning: data.positioning || null,
        channel: data.channel || null,
        budget: data.budget || null,
        competitors: data.competitors || [],
        goals: data.goals || [],
      })
      .select()
      .single();

    if (error) return null;
    await loadBusinesses();
    setCurrentBusinessId(biz.id);
    await saveBusinessMemory(biz);
    return biz;
  };

  return (
    <WorkspaceContext.Provider
      value={{ businesses, currentBusiness, loading, setCurrentBusinessId, refresh, createBusiness }}
    >
      {children}
    </WorkspaceContext.Provider>
  );
}

export function useWorkspace() {
  return useContext(WorkspaceContext);
}
