'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Atom, ArrowRight, ArrowLeft, Check, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ThemeToggle } from '@/components/theme-toggle';
import { useAuth } from '@/components/auth-provider';
import { supabase } from '@/lib/supabase';
import { saveBusinessMemory } from '@/lib/memory-store';
import { logActivity } from '@/lib/activity-logger';
import { toast } from 'sonner';
import Link from 'next/link';

interface Question {
  id: string;
  question: string;
  field: string;
  type: 'text' | 'select' | 'tags';
  placeholder?: string;
  options?: { label: string; value: string }[];
  hint?: string;
}

const questions: Question[] = [
  {
    id: 'name',
    question: 'What is your business name?',
    field: 'name',
    type: 'text',
    placeholder: 'e.g. Bloom Skincare',
    hint: 'This will be the name of your brand workspace.',
  },
  {
    id: 'industry',
    question: 'What industry is your business in?',
    field: 'industry',
    type: 'text',
    placeholder: 'e.g. Skincare, Coffee, Fitness, Legal...',
    hint: 'Be as specific as you can — it helps the AI generate better strategy.',
  },
  {
    id: 'country',
    question: 'Which country are you operating in?',
    field: 'country',
    type: 'text',
    placeholder: 'e.g. United States',
    hint: 'Your market location affects positioning and competitor analysis.',
  },
  {
    id: 'positioning',
    question: 'Is your brand luxury or affordable?',
    field: 'positioning',
    type: 'select',
    options: [
      { label: 'Luxury / Premium', value: 'luxury' },
      { label: 'Affordable / Value', value: 'affordable' },
    ],
    hint: 'This shapes your entire brand voice and visual identity.',
  },
  {
    id: 'channel',
    question: 'Are you primarily online or physical?',
    field: 'channel',
    type: 'select',
    options: [
      { label: 'Online / E-commerce', value: 'online' },
      { label: 'Physical / Local', value: 'physical' },
      { label: 'Both', value: 'online' },
    ],
    hint: 'Where your customers find and buy from you.',
  },
  {
    id: 'budget',
    question: 'What is your monthly marketing budget?',
    field: 'budget',
    type: 'select',
    options: [
      { label: 'Under $500', value: 'under-500' },
      { label: '$500 - $2,000', value: '500-2000' },
      { label: '$2,000 - $5,000', value: '2000-5000' },
      { label: '$5,000+', value: '5000+' },
    ],
    hint: 'This helps us tailor your marketing strategy and growth plan.',
  },
  {
    id: 'competitors',
    question: 'Who are your main competitors?',
    field: 'competitors',
    type: 'tags',
    placeholder: 'Type a name and press Enter...',
    hint: 'List 1-3 competitors. If unsure, we will analyze your industry for you.',
  },
  {
    id: 'goals',
    question: 'What are your top goals?',
    field: 'goals',
    type: 'tags',
    placeholder: 'Type a goal and press Enter...',
    hint: 'e.g. Increase sales, Build brand awareness, Launch new product...',
  },
];

export default function OnboardingPage() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({});
  const [tagInput, setTagInput] = useState('');
  const [generating, setGenerating] = useState(false);
  const router = useRouter();
  const { session, loading: authLoading } = useAuth();

  if (!authLoading && !session) {
    router.push('/signup');
  }

  const current = questions[step];
  const isLast = step === questions.length - 1;

  const handleNext = () => {
    if (isLast) {
      handleGenerate();
    } else {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step > 0) setStep(step - 1);
  };

  const handleTagAdd = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && tagInput.trim()) {
      e.preventDefault();
      const field = current.field;
      const existing = (answers[field] as string[]) || [];
      setAnswers({ ...answers, [field]: [...existing, tagInput.trim()] });
      setTagInput('');
    }
  };

  const handleTagRemove = (idx: number) => {
    const field = current.field;
    const existing = (answers[field] as string[]) || [];
    setAnswers({ ...answers, [field]: existing.filter((_, i) => i !== idx) });
  };

  const canProceed = () => {
    const val = answers[current.field];
    if (current.type === 'tags') return Array.isArray(val) && val.length > 0;
    return !!val;
  };

  const handleGenerate = async () => {
    setGenerating(true);
    try {
      const userId = session?.user?.id;
      if (!userId) throw new Error('Not authenticated');

      const { data: business, error: bizError } = await supabase
        .from('businesses')
        .insert({
          user_id: userId,
          name: answers.name as string,
          industry: answers.industry as string,
          country: answers.country as string,
          positioning: answers.positioning as string,
          channel: answers.channel as string,
          budget: answers.budget as string,
          competitors: (answers.competitors as string[]) || [],
          goals: (answers.goals as string[]) || [],
        })
        .select()
        .single();

      if (bizError) throw bizError;

      await saveBusinessMemory(business);
      await logActivity({
        userId,
        businessId: business.id,
        module: 'onboarding',
        summary: `Created business: ${business.name}`,
        status: 'completed',
      });

      toast.success('Brand workspace created!');
      router.push(`/dashboard?business=${business.id}`);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to create business';
      toast.error(msg);
      setGenerating(false);
    }
  };

  if (generating) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="absolute inset-0 grid-bg opacity-20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-primary/20 rounded-full blur-[100px] animate-pulse-glow" />
        <div className="relative z-10 text-center max-w-md">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="h-20 w-20 rounded-2xl bg-primary flex items-center justify-center mx-auto mb-6 glow"
          >
            <Atom className="h-10 w-10 text-primary-foreground animate-pulse" />
          </motion.div>
          <h2 className="text-2xl font-display font-bold mb-3">Building your brand workspace...</h2>
          <p className="text-muted-foreground mb-8">
            Our AI is analyzing your answers and preparing your personalized brand workspace.
          </p>
          <div className="space-y-3">
            {['Creating workspace', 'Analyzing your market', 'Preparing AI team'].map((item, i) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.5 }}
                className="flex items-center gap-3 text-sm text-muted-foreground"
              >
                <Loader2 className="h-4 w-4 animate-spin text-primary" />
                {item}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <div className="absolute inset-0 grid-bg opacity-15" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[400px] bg-primary/10 rounded-full blur-[140px]" />

      <nav className="relative z-10 px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="h-8 w-8 rounded-xl bg-primary flex items-center justify-center">
            <Atom className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="font-display font-bold text-lg tracking-tight">ForgeAI</span>
        </Link>
        <ThemeToggle />
      </nav>

      <div className="relative z-10 flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-2xl">
          {/* Progress */}
          <div className="flex items-center gap-2 mb-8">
            {questions.map((q, i) => (
              <div
                key={q.id}
                className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                  i <= step ? 'bg-primary' : 'bg-muted'
                }`}
              />
            ))}
          </div>

          <div className="text-sm text-muted-foreground mb-2">
            Question {step + 1} of {questions.length}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="rounded-2xl glass-card p-8"
            >
              <h2 className="text-2xl font-display font-bold mb-2">{current.question}</h2>
              {current.hint && (
                <p className="text-sm text-muted-foreground mb-6">{current.hint}</p>
              )}

              {current.type === 'text' && (
                <Input
                  type="text"
                  placeholder={current.placeholder}
                  value={(answers[current.field] as string) || ''}
                  onChange={(e) => setAnswers({ ...answers, [current.field]: e.target.value })}
                  className="text-lg h-12"
                  autoFocus
                />
              )}

              {current.type === 'select' && (
                <div className="grid gap-3">
                  {current.options?.map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => setAnswers({ ...answers, [current.field]: opt.value })}
                      className={`flex items-center justify-between px-5 py-4 rounded-xl border transition-all text-left ${
                        answers[current.field] === opt.value
                          ? 'border-primary bg-primary/10'
                          : 'border-border hover:border-primary/40 hover:bg-muted/50'
                      }`}
                    >
                      <span className="font-medium">{opt.label}</span>
                      {answers[current.field] === opt.value && (
                        <Check className="h-5 w-5 text-primary" />
                      )}
                    </button>
                  ))}
                </div>
              )}

              {current.type === 'tags' && (
                <div className="space-y-3">
                  <Input
                    type="text"
                    placeholder={current.placeholder}
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    onKeyDown={handleTagAdd}
                    className="text-lg h-12"
                    autoFocus
                  />
                  <div className="flex flex-wrap gap-2">
                    {((answers[current.field] as string[]) || []).map((tag, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm"
                      >
                        {tag}
                        <button
                          onClick={() => handleTagRemove(idx)}
                          className="hover:text-destructive transition-colors"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between mt-8">
                <Button
                  variant="ghost"
                  onClick={handleBack}
                  disabled={step === 0}
                >
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back
                </Button>
                <Button
                  onClick={handleNext}
                  disabled={!canProceed()}
                  className="group"
                >
                  {isLast ? 'Generate My Brand' : 'Next'}
                  <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-0.5 transition-transform" />
                </Button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
