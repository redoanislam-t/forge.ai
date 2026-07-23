'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { History, Pin, Trash2, Search, MessageSquare, ArrowUpRight, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useAuth } from '@/components/auth-provider';
import { useWorkspace } from '@/components/workspace-provider';
import { getActivityHistory, togglePin, deleteActivity } from '@/lib/activity-logger';
import type { ActivityHistory as ActivityItem } from '@/types/database';
import { toast } from 'sonner';
import Link from 'next/link';

const STATUS_COLORS: Record<string, string> = {
  completed: 'bg-green-500/10 text-green-600 dark:text-green-400',
  in_progress: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
  draft: 'bg-yellow-500/10 text-yellow-600 dark:text-yellow-400',
};

function formatDateTime(dateStr: string): { date: string; time: string } {
  const d = new Date(dateStr);
  return {
    date: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    time: d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
  };
}

export default function HistoryPage() {
  const { user } = useAuth();
  const { businesses } = useWorkspace();
  const [activities, setActivities] = useState<ActivityItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterModule, setFilterModule] = useState('all');

  const loadActivities = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    const data = await getActivityHistory(user.id, { limit: 100 });
    setActivities(data);
    setLoading(false);
  }, [user]);

  useEffect(() => {
    loadActivities();
  }, [loadActivities]);

  const handlePin = async (id: string, pinned: boolean) => {
    await togglePin(id, !pinned);
    setActivities(prev => prev.map(a => a.id === id ? { ...a, pinned: !pinned } : a));
  };

  const handleDelete = async (id: string) => {
    await deleteActivity(id);
    setActivities(prev => prev.filter(a => a.id !== id));
    toast.success('Activity deleted');
  };

  const businessName = (id: string | null) => {
    if (!id) return '—';
    const b = businesses.find(b => b.id === id);
    return b?.name || 'Unknown';
  };

  const modules = ['all', 'ai-team', 'brand-dna', 'brand-identity', 'toolkit', 'onboarding'];

  const filtered = activities.filter(a => {
    const matchesSearch = a.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.specialist?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesModule = filterModule === 'all' || a.module === filterModule;
    return matchesSearch && matchesModule;
  });

  const pinnedItems = filtered.filter(a => a.pinned);
  const unpinnedItems = filtered.filter(a => !a.pinned);

  const renderActivity = (item: ActivityItem) => {
    const { date, time } = formatDateTime(item.created_at);
    return (
      <motion.div
        key={item.id}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className={`rounded-xl border bg-card p-4 hover:shadow-sm transition-shadow ${item.pinned ? 'ring-1 ring-primary/30' : ''}`}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <Badge variant="secondary" className="text-xs">
                {item.module.replace(/-/g, ' ')}
              </Badge>
              {item.specialist && (
                <Badge variant="outline" className="text-xs">
                  {item.specialist}
                </Badge>
              )}
              <Badge variant="secondary" className={`text-xs ${STATUS_COLORS[item.status] || STATUS_COLORS.completed}`}>
                {item.status}
              </Badge>
            </div>
            <p className="text-sm font-medium mb-1">{item.summary}</p>
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <span>{date} at {time}</span>
              <span>·</span>
              <span>{businessName(item.business_id)}</span>
            </div>
          </div>
          <div className="flex items-center gap-1 shrink-0">
            {item.conversation_id && (
              <Link href={`/dashboard/ai-team?conversation=${item.conversation_id}`}>
                <Button size="icon" variant="ghost" className="h-8 w-8" title="Continue conversation">
                  <ArrowUpRight className="h-4 w-4" />
                </Button>
              </Link>
            )}
            <Button
              size="icon"
              variant="ghost"
              className={`h-8 w-8 ${item.pinned ? 'text-primary' : 'text-muted-foreground'}`}
              onClick={() => handlePin(item.id, item.pinned)}
              title={item.pinned ? 'Unpin' : 'Pin'}
            >
              <Pin className={`h-4 w-4 ${item.pinned ? 'fill-current' : ''}`} />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              className="h-8 w-8 text-muted-foreground hover:text-destructive"
              onClick={() => handleDelete(item.id)}
              title="Delete"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <h1 className="text-2xl font-bold tracking-tight">Activity History</h1>
        <p className="text-muted-foreground mt-1">
          Every action across all AI specialists and modules — your complete timeline.
        </p>
      </motion.div>

      <div className="flex flex-col sm:flex-row gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search activities..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-muted-foreground" />
          <select
            value={filterModule}
            onChange={(e) => setFilterModule(e.target.value)}
            className="h-10 rounded-md border border-input bg-background px-3 text-sm"
          >
            {modules.map(m => (
              <option key={m} value={m}>{m === 'all' ? 'All Modules' : m.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase())}</option>
            ))}
          </select>
        </div>
      </div>

      <ScrollArea className="h-[calc(100vh-280px)]">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <History className="h-8 w-8 text-muted-foreground animate-pulse" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <History className="h-12 w-12 text-muted-foreground mb-4" />
            <p className="text-muted-foreground">No activity yet.</p>
            <p className="text-sm text-muted-foreground mt-1">
              Start a conversation with an AI specialist or generate your Brand DNA to see activity here.
            </p>
            <Link href="/dashboard/ai-team">
              <Button className="mt-4" variant="outline">
                <MessageSquare className="h-4 w-4 mr-2" />
                Chat with AI Team
              </Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-2">
            {pinnedItems.length > 0 && (
              <>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide px-1">Pinned</p>
                {pinnedItems.map(renderActivity)}
                <div className="h-2" />
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide px-1">All Activity</p>
              </>
            )}
            {unpinnedItems.map(renderActivity)}
          </div>
        )}
      </ScrollArea>
    </div>
  );
}
