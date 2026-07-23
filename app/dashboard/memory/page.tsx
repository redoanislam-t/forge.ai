'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Brain, Download, Trash2, Edit3, Save, X, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useWorkspace } from '@/components/workspace-provider';
import { useAuth } from '@/components/auth-provider';
import { loadMemory, saveMemoryEntry, deleteMemoryEntry, exportMemory, DEFAULT_MEMORY_KEYS } from '@/lib/memory-store';
import { saveBusinessMemory } from '@/lib/memory-store';
import { toast } from 'sonner';

interface MemoryItem {
  key: string;
  value: string;
  category: string;
}

const CATEGORY_COLORS: Record<string, string> = {
  business: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
  strategy: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400',
  identity: 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400',
  general: 'bg-gray-500/10 text-gray-600 dark:text-gray-400',
};

export default function MemoryPage() {
  const { currentBusiness } = useWorkspace();
  const { user } = useAuth();
  const [memories, setMemories] = useState<MemoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingKey, setEditingKey] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [newKey, setNewKey] = useState('');
  const [newValue, setNewValue] = useState('');
  const [newCategory, setNewCategory] = useState('general');

  const loadMemories = useCallback(async () => {
    if (!currentBusiness) return;
    setLoading(true);
    await saveBusinessMemory(currentBusiness);
    const map = await loadMemory(currentBusiness.id);
    const items: MemoryItem[] = [];
    for (const { key, category } of DEFAULT_MEMORY_KEYS) {
      items.push({ key, value: map.get(key) || '', category });
    }
    map.forEach((value, key) => {
      if (!DEFAULT_MEMORY_KEYS.some(d => d.key === key)) {
        items.push({ key, value, category: 'general' });
      }
    });
    setMemories(items);
    setLoading(false);
  }, [currentBusiness]);

  useEffect(() => {
    loadMemories();
  }, [loadMemories]);

  if (!currentBusiness) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <div className="text-center">
          <Brain className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">Select a business to manage its memory.</p>
        </div>
      </div>
    );
  }

  const handleSave = async (key: string) => {
    if (!currentBusiness) return;
    const item = memories.find(m => m.key === key);
    await saveMemoryEntry(currentBusiness.id, key, editValue, item?.category || 'general');
    setMemories(prev => prev.map(m => m.key === key ? { ...m, value: editValue } : m));
    setEditingKey(null);
    toast.success('Memory updated');
  };

  const handleDelete = async (key: string) => {
    if (!currentBusiness) return;
    await deleteMemoryEntry(currentBusiness.id, key);
    setMemories(prev => prev.map(m => m.key === key ? { ...m, value: '' } : m));
    toast.success('Memory cleared');
  };

  const handleAdd = async () => {
    if (!currentBusiness || !newKey.trim()) return;
    await saveMemoryEntry(currentBusiness.id, newKey.trim(), newValue, newCategory);
    setMemories(prev => [...prev, { key: newKey.trim(), value: newValue, category: newCategory }]);
    setNewKey('');
    setNewValue('');
    toast.success('Memory entry added');
  };

  const handleExport = async () => {
    if (!currentBusiness) return;
    const json = await exportMemory(currentBusiness.id);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${currentBusiness.name}-memory.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Memory exported');
  };

  const filtered = memories.filter(m =>
    m.key.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.value.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filledCount = memories.filter(m => m.value).length;

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">AI Memory</h1>
            <p className="text-muted-foreground mt-1">
              {currentBusiness.name} — {filledCount} of {memories.length} memory entries filled
            </p>
          </div>
          <Button variant="outline" onClick={handleExport}>
            <Download className="h-4 w-4 mr-2" />
            Export Memory
          </Button>
        </div>
      </motion.div>

      <div className="flex items-center gap-2">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search memory..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      <div className="rounded-2xl border bg-card/50 p-4 space-y-3">
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Add New Memory</h3>
        <div className="flex flex-col sm:flex-row gap-2">
          <Input
            placeholder="Memory key (e.g. target_audience)"
            value={newKey}
            onChange={(e) => setNewKey(e.target.value)}
            className="flex-1"
          />
          <Input
            placeholder="Memory value"
            value={newValue}
            onChange={(e) => setNewValue(e.target.value)}
            className="flex-1"
          />
          <select
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
            className="h-10 rounded-md border border-input bg-background px-3 text-sm"
          >
            <option value="general">General</option>
            <option value="business">Business</option>
            <option value="strategy">Strategy</option>
            <option value="identity">Identity</option>
          </select>
          <Button onClick={handleAdd} disabled={!newKey.trim()}>
            <Save className="h-4 w-4 mr-2" />
            Add
          </Button>
        </div>
      </div>

      <ScrollArea className="h-[calc(100vh-340px)]">
        <div className="space-y-2">
          {loading ? (
            <p className="text-muted-foreground text-center py-8">Loading memory...</p>
          ) : filtered.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">No memory entries found.</p>
          ) : (
            filtered.map((item) => (
              <motion.div
                key={item.key}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-xl border bg-card p-4 hover:shadow-sm transition-shadow"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-mono text-sm font-medium">{item.key}</span>
                      <Badge variant="secondary" className={`text-xs ${CATEGORY_COLORS[item.category] || CATEGORY_COLORS.general}`}>
                        {item.category}
                      </Badge>
                    </div>
                    {editingKey === item.key ? (
                      <div className="flex gap-2 mt-2">
                        <Input
                          value={editValue}
                          onChange={(e) => setEditValue(e.target.value)}
                          className="flex-1"
                          autoFocus
                        />
                        <Button size="sm" onClick={() => handleSave(item.key)}>
                          <Save className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="ghost" onClick={() => setEditingKey(null)}>
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    ) : (
                      <p className={`text-sm ${item.value ? 'text-foreground' : 'text-muted-foreground italic'}`}>
                        {item.value || 'Not set'}
                      </p>
                    )}
                  </div>
                  {editingKey !== item.key && (
                    <div className="flex items-center gap-1 shrink-0">
                      <Button
                        size="icon"
                        variant="ghost"
                        className="h-8 w-8"
                        onClick={() => { setEditingKey(item.key); setEditValue(item.value); }}
                      >
                        <Edit3 className="h-4 w-4" />
                      </Button>
                      {item.value && (
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-8 w-8 text-muted-foreground hover:text-destructive"
                          onClick={() => handleDelete(item.key)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  )}
                </div>
              </motion.div>
            ))
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
