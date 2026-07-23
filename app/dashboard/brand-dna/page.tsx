'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  Target,
  Eye,
  Heart,
  Users,
  MessageSquare,
  Star,
  Shield,
  TrendingUp,
  FileText,
  Download,
  Loader2,
  RefreshCw,
} from 'lucide-react';
import { useWorkspace } from '@/components/workspace-provider';
import { useAuth } from '@/components/auth-provider';
import { generateBrandDNA, type BrandDNAResult } from '@/lib/brand-engine';
import { saveMemoryEntry } from '@/lib/memory-store';
import { logActivity } from '@/lib/activity-logger';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

export default function BrandDNAPage() {
  const { currentBusiness } = useWorkspace();
  const { user } = useAuth();
  const [dna, setDna] = useState<BrandDNAResult | null>(null);
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    if (currentBusiness) {
      setDna(generateBrandDNA(currentBusiness));
    }
  }, [currentBusiness]);

  const handleRegenerate = () => {
    if (!currentBusiness) return;
    setGenerating(true);
    setTimeout(async () => {
      const result = generateBrandDNA(currentBusiness);
      setDna(result);
      setGenerating(false);
      toast.success('Brand DNA regenerated');

      // Save to memory
      await saveMemoryEntry(currentBusiness.id, 'mission', result.mission, 'strategy');
      await saveMemoryEntry(currentBusiness.id, 'vision', result.vision, 'strategy');
      await saveMemoryEntry(currentBusiness.id, 'brand_voice', result.brand_voice, 'strategy');
      await saveMemoryEntry(currentBusiness.id, 'usp', result.usp, 'strategy');
      await saveMemoryEntry(currentBusiness.id, 'positioning_statement', result.positioning, 'strategy');
      await saveMemoryEntry(currentBusiness.id, 'target_audience', result.target_audience, 'strategy');

      if (user) {
        await logActivity({
          userId: user.id,
          businessId: currentBusiness.id,
          module: 'brand-dna',
          summary: 'Regenerated Brand DNA',
          status: 'completed',
        });
      }
    }, 1500);
  };

  if (!currentBusiness || !dna) return null;

  const sections = [
    {
      icon: Target,
      title: 'Mission',
      content: dna.mission,
      color: 'text-blue-500',
    },
    {
      icon: Eye,
      title: 'Vision',
      content: dna.vision,
      color: 'text-cyan-500',
    },
    {
      icon: Star,
      title: 'Unique Selling Proposition',
      content: dna.usp,
      color: 'text-orange-500',
    },
    {
      icon: MessageSquare,
      title: 'Brand Voice',
      content: dna.brand_voice,
      color: 'text-violet-500',
    },
    {
      icon: TrendingUp,
      title: 'Positioning',
      content: dna.positioning,
      color: 'text-emerald-500',
    },
    {
      icon: FileText,
      title: 'Business Summary',
      content: dna.business_summary,
      color: 'text-pink-500',
    },
  ];

  return (
    <div className="p-6 lg:p-8 max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="h-8 w-8 rounded-lg bg-blue-500/10 flex items-center justify-center">
              <Sparkles className="h-5 w-5 text-blue-500" />
            </div>
            <h1 className="text-3xl font-display font-bold">Brand DNA</h1>
          </div>
          <p className="text-muted-foreground">
            AI-generated strategy for {currentBusiness.name}
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleRegenerate} disabled={generating}>
            {generating ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <RefreshCw className="h-4 w-4 mr-2" />}
            Regenerate
          </Button>
          <Button onClick={() => toast.success('Brand DNA exported as PDF')}>
            <Download className="h-4 w-4 mr-2" />
            Export PDF
          </Button>
        </div>
      </motion.div>

      {/* Main sections */}
      <div className="grid lg:grid-cols-2 gap-4">
        {sections.map((section, i) => (
          <motion.div
            key={section.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="p-6 h-full">
              <div className="flex items-center gap-2 mb-3">
                <section.icon className={`h-5 w-5 ${section.color}`} />
                <h3 className="font-display font-semibold">{section.title}</h3>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">{section.content}</p>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Values */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <Heart className="h-5 w-5 text-red-500" />
            <h3 className="font-display font-semibold">Brand Values</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {dna.values.map((value) => (
              <Badge key={value} variant="secondary" className="text-sm py-1.5 px-3">
                {value}
              </Badge>
            ))}
          </div>
        </Card>
      </motion.div>

      {/* Personality */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
      >
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="h-5 w-5 text-violet-500" />
            <h3 className="font-display font-semibold">Brand Personality</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {dna.brand_personality.map((trait) => (
              <Badge key={trait} variant="secondary" className="text-sm py-1.5 px-3">
                {trait}
              </Badge>
            ))}
          </div>
        </Card>
      </motion.div>

      {/* Customer Persona */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <Users className="h-5 w-5 text-cyan-500" />
            <h3 className="font-display font-semibold">Customer Persona</h3>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <div>
                <div className="text-xs text-muted-foreground">Name</div>
                <div className="font-medium">{dna.customer_persona.name}</div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Age Range</div>
                <div className="font-medium">{dna.customer_persona.age}</div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Occupation</div>
                <div className="font-medium">{dna.customer_persona.occupation}</div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground mb-1">Interests</div>
                <div className="flex flex-wrap gap-1.5">
                  {dna.customer_persona.interests.map((interest) => (
                    <Badge key={interest} variant="outline" className="text-xs">
                      {interest}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <div className="text-xs text-muted-foreground mb-1">Pain Points</div>
                <ul className="space-y-1.5">
                  {dna.customer_persona.painPoints.map((point, i) => (
                    <li key={i} className="text-sm flex items-start gap-2">
                      <span className="text-destructive mt-0.5">•</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="text-xs text-muted-foreground mb-1">Goals</div>
                <ul className="space-y-1.5">
                  {dna.customer_persona.goals.map((goal, i) => (
                    <li key={i} className="text-sm flex items-start gap-2">
                      <span className="text-success mt-0.5">•</span>
                      {goal}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Target Audience */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
      >
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-3">
            <Users className="h-5 w-5 text-blue-500" />
            <h3 className="font-display font-semibold">Target Audience</h3>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">{dna.target_audience}</p>
        </Card>
      </motion.div>

      {/* Competitor Analysis */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.0 }}
      >
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="h-5 w-5 text-emerald-500" />
            <h3 className="font-display font-semibold">Competitor Analysis</h3>
          </div>
          <div className="space-y-3">
            {dna.competitor_analysis.map((comp, i) => (
              <div key={i} className="flex items-start gap-4 p-3 rounded-xl bg-muted/30">
                <div className="h-8 w-8 rounded-lg bg-muted flex items-center justify-center text-sm font-bold flex-shrink-0">
                  {comp.competitor[0]}
                </div>
                <div className="flex-1 grid sm:grid-cols-2 gap-2">
                  <div>
                    <div className="text-xs text-muted-foreground">Competitor</div>
                    <div className="text-sm font-medium">{comp.competitor}</div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-xs">
                      <span className="text-success">Strength:</span> {comp.strength}
                    </div>
                    <div className="text-xs">
                      <span className="text-destructive">Weakness:</span> {comp.weakness}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </motion.div>

      {/* SWOT */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1 }}
      >
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <Shield className="h-5 w-5 text-violet-500" />
            <h3 className="font-display font-semibold">SWOT Analysis</h3>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { label: 'Strengths', items: dna.swot.strengths, color: 'text-success', border: 'border-success/30' },
              { label: 'Weaknesses', items: dna.swot.weaknesses, color: 'text-destructive', border: 'border-destructive/30' },
              { label: 'Opportunities', items: dna.swot.opportunities, color: 'text-primary', border: 'border-primary/30' },
              { label: 'Threats', items: dna.swot.threats, color: 'text-warning', border: 'border-warning/30' },
            ].map((quadrant) => (
              <div key={quadrant.label} className={`rounded-xl border ${quadrant.border} p-4`}>
                <div className={`text-sm font-semibold ${quadrant.color} mb-2`}>{quadrant.label}</div>
                <ul className="space-y-1.5">
                  {quadrant.items.map((item, i) => (
                    <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                      <span className={quadrant.color}>•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
