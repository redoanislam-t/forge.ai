'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Palette,
  Type,
  Download,
  RefreshCw,
  Loader2,
  ImageIcon,
  Shapes,
  Camera,
  Grid3x3,
  Eye,
  BookOpen,
} from 'lucide-react';
import { useWorkspace } from '@/components/workspace-provider';
import { useAuth } from '@/components/auth-provider';
import { generateBrandIdentity, type BrandIdentityResult } from '@/lib/brand-engine';
import { saveMemoryEntry } from '@/lib/memory-store';
import { logActivity } from '@/lib/activity-logger';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

export default function BrandIdentityPage() {
  const { currentBusiness } = useWorkspace();
  const { user } = useAuth();
  const [identity, setIdentity] = useState<BrandIdentityResult | null>(null);
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    if (currentBusiness) {
      setIdentity(generateBrandIdentity(currentBusiness));
    }
  }, [currentBusiness]);

  const handleRegenerate = () => {
    if (!currentBusiness) return;
    setGenerating(true);
    setTimeout(async () => {
      const result = generateBrandIdentity(currentBusiness);
      setIdentity(result);
      setGenerating(false);
      toast.success('Brand identity regenerated');

      // Save to memory
      await saveMemoryEntry(currentBusiness.id, 'color_palette', result.color_palette.join(', '), 'identity');
      await saveMemoryEntry(currentBusiness.id, 'typography', `${result.typography.primary}, ${result.typography.secondary}, ${result.typography.body}`, 'identity');
      await saveMemoryEntry(currentBusiness.id, 'icon_style', result.icon_style, 'identity');
      await saveMemoryEntry(currentBusiness.id, 'visual_language', result.visual_language, 'identity');

      if (user) {
        await logActivity({
          userId: user.id,
          businessId: currentBusiness.id,
          module: 'brand-identity',
          summary: 'Regenerated Brand Identity',
          status: 'completed',
        });
      }
    }, 1500);
  };

  if (!currentBusiness || !identity) return null;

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
            <div className="h-8 w-8 rounded-lg bg-pink-500/10 flex items-center justify-center">
              <Palette className="h-5 w-5 text-pink-500" />
            </div>
            <h1 className="text-3xl font-display font-bold">Brand Identity</h1>
          </div>
          <p className="text-muted-foreground">
            Visual identity system for {currentBusiness.name}
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleRegenerate} disabled={generating}>
            {generating ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <RefreshCw className="h-4 w-4 mr-2" />}
            Regenerate
          </Button>
          <Button onClick={() => toast.success('Brand Book PDF downloaded')}>
            <Download className="h-4 w-4 mr-2" />
            Download Brand Book
          </Button>
        </div>
      </motion.div>

      {/* Logo Concepts */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <Palette className="h-5 w-5 text-pink-500" />
            <h3 className="font-display font-semibold">Logo Concepts</h3>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {identity.logo_concepts.map((concept, i) => (
              <div key={i} className="rounded-xl border border-border/40 p-6 text-center hover:border-primary/40 transition-colors group cursor-pointer">
                <div className="h-24 rounded-xl bg-gradient-to-br from-muted/50 to-muted/20 flex items-center justify-center mb-4 group-hover:from-primary/10 group-hover:to-accent/10 transition-all">
                  <span className="text-2xl font-display font-bold gradient-text">
                    {currentBusiness.name.split(' ').map(w => w[0]).join('').slice(0, 3)}
                  </span>
                </div>
                <div className="font-medium text-sm mb-1">{concept.name}</div>
                <div className="text-xs text-muted-foreground mb-2">{concept.style}</div>
                <p className="text-xs text-muted-foreground leading-relaxed">{concept.description}</p>
              </div>
            ))}
          </div>
        </Card>
      </motion.div>

      {/* Color Palette */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <Grid3x3 className="h-5 w-5 text-orange-500" />
            <h3 className="font-display font-semibold">Color Palette</h3>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
            {identity.color_palette.map((color, i) => (
              <div key={i} className="group cursor-pointer">
                <div
                  className="h-24 rounded-xl mb-2 group-hover:scale-105 transition-transform"
                  style={{ backgroundColor: color }}
                />
                <div className="text-xs font-mono text-muted-foreground text-center">{color}</div>
              </div>
            ))}
          </div>
        </Card>
      </motion.div>

      {/* Typography */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <Type className="h-5 w-5 text-blue-500" />
            <h3 className="font-display font-semibold">Typography System</h3>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="rounded-xl border border-border/40 p-4">
              <div className="text-xs text-muted-foreground mb-1">Primary Font</div>
              <div className="text-2xl font-display font-bold mb-2">{identity.typography.primary}</div>
              <div className="text-sm text-muted-foreground">Used for headings and display</div>
            </div>
            <div className="rounded-xl border border-border/40 p-4">
              <div className="text-xs text-muted-foreground mb-1">Secondary Font</div>
              <div className="text-2xl font-display font-bold mb-2">{identity.typography.secondary}</div>
              <div className="text-sm text-muted-foreground">Used for subheadings</div>
            </div>
            <div className="rounded-xl border border-border/40 p-4">
              <div className="text-xs text-muted-foreground mb-1">Body Font</div>
              <div className="text-2xl font-display font-bold mb-2">{identity.typography.body}</div>
              <div className="text-sm text-muted-foreground">Used for paragraphs and UI</div>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2">
            <Badge variant="secondary">Type Scale: {identity.typography.scale}</Badge>
          </div>
        </Card>
      </motion.div>

      {/* Visual Language Details */}
      <div className="grid lg:grid-cols-2 gap-4">
        {[
          { icon: Shapes, title: 'Icon Style', content: identity.icon_style, color: 'text-violet-500' },
          { icon: ImageIcon, title: 'Illustration Style', content: identity.illustration_style, color: 'text-cyan-500' },
          { icon: Camera, title: 'Photography Direction', content: identity.photography_direction, color: 'text-emerald-500' },
          { icon: Grid3x3, title: 'Brand Patterns', content: identity.brand_patterns, color: 'text-orange-500' },
          { icon: Eye, title: 'Visual Language', content: identity.visual_language, color: 'text-pink-500' },
          { icon: BookOpen, title: 'Brand Guidelines', content: identity.brand_guidelines, color: 'text-blue-500' },
        ].map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + i * 0.1 }}
          >
            <Card className="p-6 h-full">
              <div className="flex items-center gap-2 mb-3">
                <item.icon className={`h-5 w-5 ${item.color}`} />
                <h3 className="font-display font-semibold">{item.title}</h3>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.content}</p>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
