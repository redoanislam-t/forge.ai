'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Users, Sparkles, ChevronLeft, MessageSquare, Trash2, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { useWorkspace } from '@/components/workspace-provider';
import { useAuth } from '@/components/auth-provider';
import { aiSpecialists } from '@/lib/constants';
import { generateAIResponse, generateAgencyResponse, getThinkingSteps, type ChatMessage } from '@/lib/ai-engine';
import { loadMemory, saveMemoryEntry, buildContextString } from '@/lib/memory-store';
import { logActivity } from '@/lib/activity-logger';
import { supabase } from '@/lib/supabase';
import { toast } from 'sonner';

const DRAFT_KEY = 'forgeai-ai-draft';
const CONVERSATION_CACHE_KEY = 'forgeai-conversation-cache';

export default function AITeamPage() {
  const { currentBusiness } = useWorkspace();
  const { user } = useAuth();
  const [selectedSpecialist, setSelectedSpecialist] = useState<string | null>(null);
  const [agencyMode, setAgencyMode] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [thinking, setThinking] = useState(false);
  const [thinkingSteps, setThinkingSteps] = useState<string[]>([]);
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [conversations, setConversations] = useState<{ id: string; specialist: string; updated_at: string }[]>([]);
  const [memoryContext, setMemoryContext] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);
  const stepTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const draftStorageKey = selectedSpecialist
    ? `${DRAFT_KEY}-${agencyMode ? 'agency' : selectedSpecialist}-${currentBusiness?.id || 'none'}`
    : '';

  // Load conversation list
  useEffect(() => {
    if (!user) return;
    supabase
      .from('ai_conversations')
      .select('id, specialist, updated_at')
      .eq('user_id', user.id)
      .order('updated_at', { ascending: false })
      .limit(20)
      .then(({ data }) => {
        if (data) setConversations(data as typeof conversations);
      });
  }, [user]);

  // Load draft from localStorage
  useEffect(() => {
    if (!draftStorageKey) return;
    const saved = localStorage.getItem(draftStorageKey);
    if (saved) setInput(saved);
  }, [draftStorageKey]);

  // Auto-save draft to localStorage
  useEffect(() => {
    if (!draftStorageKey) return;
    const timer = setTimeout(() => {
      localStorage.setItem(draftStorageKey, input);
    }, 500);
    return () => clearTimeout(timer);
  }, [input, draftStorageKey]);

  // Load memory context when business changes
  useEffect(() => {
    if (!currentBusiness) return;
    loadMemory(currentBusiness.id).then(map => {
      setMemoryContext(buildContextString(map));
    });
  }, [currentBusiness]);

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, thinking]);

  // Cleanup thinking step timer
  useEffect(() => {
    return () => {
      if (stepTimerRef.current) clearTimeout(stepTimerRef.current);
    };
  }, []);

  const startConversation = useCallback((specialistId: string, isAgency: boolean) => {
    const specialist = aiSpecialists.find(s => s.id === specialistId);
    if (!specialist && !isAgency) return;

    const greeting: ChatMessage = {
      id: `msg-${Date.now()}`,
      role: 'assistant',
      content: isAgency
        ? `Welcome to Agency Mode. All 10 AI specialists are ready to collaborate on your brand. Tell us what you need and we'll work together to give you a unified recommendation.`
        : generateAIResponse(specialistId, 'hello', currentBusiness).content,
      timestamp: new Date().toISOString(),
      specialist: isAgency ? 'agency' : specialistId,
    };
    setMessages([greeting]);
    setThinking(false);
    setThinkingSteps([]);
    setCurrentStepIdx(0);
    setConversationId(null);
  }, [currentBusiness]);

  const handleSelectSpecialist = (specialistId: string) => {
    setSelectedSpecialist(specialistId);
    setAgencyMode(false);
    startConversation(specialistId, false);
  };

  const handleAgencyMode = () => {
    setAgencyMode(true);
    setSelectedSpecialist(null);
    startConversation('', true);
  };

  const handleSendMessage = async () => {
    if (!input.trim() || thinking) return;
    if (!selectedSpecialist && !agencyMode) return;

    const userMessage: ChatMessage = {
      id: `msg-${Date.now()}`,
      role: 'user',
      content: input.trim(),
      timestamp: new Date().toISOString(),
    };
    const currentInput = input.trim();
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    if (draftStorageKey) localStorage.removeItem(draftStorageKey);
    setThinking(true);

    const steps = agencyMode
      ? getThinkingSteps('agency', currentInput)
      : getThinkingSteps(selectedSpecialist!, currentInput);
    setThinkingSteps(steps);
    setCurrentStepIdx(0);

    // Animate thinking steps
    const animateSteps = (idx: number) => {
      if (idx < steps.length - 1) {
        stepTimerRef.current = setTimeout(() => {
          setCurrentStepIdx(idx + 1);
          animateSteps(idx + 1);
        }, 800);
      }
    };
    animateSteps(0);

    // Simulate AI processing delay
    await new Promise(resolve => setTimeout(resolve, 1200 + steps.length * 800));

    const response = agencyMode
      ? generateAgencyResponse(currentInput, currentBusiness)
      : generateAIResponse(selectedSpecialist!, currentInput, currentBusiness, memoryContext);

    const aiMessage: ChatMessage = {
      id: `msg-${Date.now() + 1}`,
      role: 'assistant',
      content: response.content,
      timestamp: new Date().toISOString(),
      specialist: agencyMode ? 'agency' : selectedSpecialist!,
    };
    setMessages(prev => [...prev, aiMessage]);
    setThinking(false);
    setThinkingSteps([]);
    setCurrentStepIdx(0);
    if (stepTimerRef.current) clearTimeout(stepTimerRef.current);

    // Save/update conversation to Supabase
    if (user) {
      const allMessages = [...messages, userMessage, aiMessage];
      const specialistName = agencyMode ? 'Agency Mode' : aiSpecialists.find(s => s.id === selectedSpecialist)?.name || 'AI';

      if (conversationId) {
        await supabase.from('ai_conversations').update({
          messages: allMessages as unknown as Record<string, unknown>[],
          updated_at: new Date().toISOString(),
        }).eq('id', conversationId);
      } else {
        const { data } = await supabase.from('ai_conversations').insert({
          user_id: user.id,
          business_id: currentBusiness?.id || null,
          specialist: specialistName,
          messages: allMessages as unknown as Record<string, unknown>[],
          agency_mode: agencyMode,
        }).select('id').single();
        if (data) setConversationId(data.id);
      }

      // Log activity
      await logActivity({
        userId: user.id,
        businessId: currentBusiness?.id,
        module: 'ai-team',
        specialist: specialistName,
        summary: currentInput.slice(0, 100),
        status: 'completed',
        conversationId: conversationId || undefined,
      });

      // Update conversation list
      supabase
        .from('ai_conversations')
        .select('id, specialist, updated_at')
        .eq('user_id', user.id)
        .order('updated_at', { ascending: false })
        .limit(20)
        .then(({ data }) => {
          if (data) setConversations(data as typeof conversations);
        });
    }

    // Save relevant info to memory
    if (currentBusiness) {
      await saveMemoryEntry(currentBusiness.id, 'last_conversation', currentInput.slice(0, 200), 'general');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleDeleteConversation = async (id: string) => {
    await supabase.from('ai_conversations').delete().eq('id', id);
    setConversations(prev => prev.filter(c => c.id !== id));
    toast.success('Conversation deleted');
  };

  const handleLoadConversation = async (id: string) => {
    const { data } = await supabase
      .from('ai_conversations')
      .select('*')
      .eq('id', id)
      .single();
    if (data) {
      setMessages((data.messages as unknown as ChatMessage[]) || []);
      setConversationId(data.id);
      setAgencyMode(data.agency_mode || false);
      setSelectedSpecialist(null);
    }
  };

  const currentSpecialist = aiSpecialists.find(s => s.id === selectedSpecialist);

  return (
    <div className="flex h-[calc(100vh-64px)]">
      {/* Sidebar — specialist selection */}
      <div className={`${selectedSpecialist || agencyMode ? 'hidden lg:flex' : 'flex'} flex-col w-72 border-r bg-card/30 shrink-0`}>
        <div className="p-4 border-b">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">AI Specialists</h2>
        </div>
        <ScrollArea className="flex-1">
          <div className="p-2 space-y-1">
            <button
              onClick={handleAgencyMode}
              className={`w-full flex items-center gap-3 rounded-lg p-3 text-left transition-colors ${agencyMode ? 'bg-primary/10 text-primary' : 'hover:bg-muted'}`}
            >
              <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-indigo-500 to-blue-500 flex items-center justify-center shrink-0">
                <Users className="h-5 w-5 text-white" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium">Agency Mode</p>
                <p className="text-xs text-muted-foreground truncate">All specialists collaborate</p>
              </div>
            </button>
            <div className="h-px bg-border my-1" />
            {aiSpecialists.map((s) => (
              <button
                key={s.id}
                onClick={() => handleSelectSpecialist(s.id)}
                className={`w-full flex items-center gap-3 rounded-lg p-3 text-left transition-colors ${selectedSpecialist === s.id ? 'bg-primary/10 text-primary' : 'hover:bg-muted'}`}
              >
                <div className={`h-9 w-9 rounded-lg bg-gradient-to-br ${s.color} flex items-center justify-center shrink-0`}>
                  <s.icon className="h-5 w-5 text-white" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium">{s.name}</p>
                  <p className="text-xs text-muted-foreground truncate">{s.role}</p>
                </div>
              </button>
            ))}
          </div>
        </ScrollArea>
        {conversations.length > 0 && (
          <div className="border-t p-2 max-h-48 overflow-y-auto">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide px-2 py-1">Recent</p>
            {conversations.map(c => (
              <div key={c.id} className="flex items-center gap-1 group">
                <button
                  onClick={() => handleLoadConversation(c.id)}
                  className="flex-1 flex items-center gap-2 rounded-lg p-2 text-left hover:bg-muted transition-colors min-w-0"
                >
                  <MessageSquare className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                  <span className="text-xs truncate">{c.specialist}</span>
                </button>
                <button
                  onClick={() => handleDeleteConversation(c.id)}
                  className="opacity-0 group-hover:opacity-100 p-1 text-muted-foreground hover:text-destructive transition-opacity"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Chat area */}
      <div className="flex-1 flex flex-col min-w-0">
        {!selectedSpecialist && !agencyMode ? (
          <div className="flex-1 flex items-center justify-center p-6">
            <div className="text-center max-w-md">
              <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center mx-auto mb-6">
                <Users className="h-8 w-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold mb-2">Your AI Team</h2>
              <p className="text-muted-foreground mb-6">
                Choose a specialist to start a conversation, or use Agency Mode to get collaborative recommendations from the entire team.
              </p>
              <Button onClick={handleAgencyMode} size="lg">
                <Sparkles className="h-5 w-5 mr-2" />
                Try Agency Mode
              </Button>
            </div>
          </div>
        ) : (
          <>
            {/* Header */}
            <div className="flex items-center gap-3 p-4 border-b bg-card/30">
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden"
                onClick={() => { setSelectedSpecialist(null); setAgencyMode(false); }}
              >
                <ChevronLeft className="h-5 w-5" />
              </Button>
              <div className={`h-10 w-10 rounded-lg bg-gradient-to-br ${agencyMode ? 'from-indigo-500 to-blue-500' : currentSpecialist?.color || 'from-blue-500 to-indigo-500'} flex items-center justify-center`}>
                {agencyMode ? <Users className="h-5 w-5 text-white" /> : currentSpecialist ? <currentSpecialist.icon className="h-5 w-5 text-white" /> : <Sparkles className="h-5 w-5 text-white" />}
              </div>
              <div className="flex-1 min-w-0">
                <h2 className="font-semibold truncate">
                  {agencyMode ? 'Agency Mode' : currentSpecialist?.name}
                </h2>
                <p className="text-xs text-muted-foreground truncate">
                  {agencyMode ? 'All specialists collaborating' : currentSpecialist?.role}
                </p>
              </div>
              {currentBusiness && (
                <Badge variant="secondary" className="hidden sm:flex">
                  {currentBusiness.name}
                </Badge>
              )}
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4">
              <AnimatePresence initial={false}>
                {messages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-[80%] rounded-2xl px-4 py-3 ${msg.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-card border'}`}>
                      <p className="text-sm whitespace-pre-wrap leading-relaxed">{msg.content}</p>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {thinking && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-start"
                >
                  <div className="bg-card border rounded-2xl px-4 py-3 max-w-[80%]">
                    <div className="space-y-2">
                      {thinkingSteps.slice(0, currentStepIdx + 1).map((step, i) => (
                        <div key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <div className={`h-2 w-2 rounded-full ${i === currentStepIdx ? 'bg-primary animate-pulse' : 'bg-muted-foreground/40'}`} />
                          {step}
                        </div>
                      ))}
                      {currentStepIdx === thinkingSteps.length - 1 && (
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <div className="flex gap-1">
                            <div className="h-1.5 w-1.5 rounded-full bg-primary animate-bounce" style={{ animationDelay: '0ms' }} />
                            <div className="h-1.5 w-1.5 rounded-full bg-primary animate-bounce" style={{ animationDelay: '150ms' }} />
                            <div className="h-1.5 w-1.5 rounded-full bg-primary animate-bounce" style={{ animationDelay: '300ms' }} />
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Input */}
            <div className="p-4 border-t bg-card/30">
              <div className="flex gap-2 items-end">
                <Textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder={`Message ${agencyMode ? 'the team' : currentSpecialist?.name || 'AI'}...`}
                  className="flex-1 min-h-[44px] max-h-32 resize-none"
                  disabled={thinking}
                />
                <Button
                  onClick={handleSendMessage}
                  disabled={!input.trim() || thinking}
                  size="icon"
                  className="h-11 w-11 shrink-0"
                >
                  <Send className="h-5 w-5" />
                </Button>
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                Drafts auto-save. Press Enter to send, Shift+Enter for new line.
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
