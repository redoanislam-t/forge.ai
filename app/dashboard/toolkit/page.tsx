'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileText, Receipt, CreditCard, Mail, FileSignature, Presentation,
  Newspaper, BookOpen, Download, X, Check, Copy,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useWorkspace } from '@/components/workspace-provider';
import { useAuth } from '@/components/auth-provider';
import { supabase } from '@/lib/supabase';
import { logActivity } from '@/lib/activity-logger';
import { toast } from 'sonner';

interface Tool {
  id: string;
  name: string;
  description: string;
  icon: typeof FileText;
  color: string;
  fields: { key: string; label: string; placeholder: string; type?: string }[];
}

const tools: Tool[] = [
  {
    id: 'invoice',
    name: 'Invoice Generator',
    description: 'Create professional invoices with your branding.',
    icon: Receipt,
    color: 'from-blue-500 to-indigo-500',
    fields: [
      { key: 'client_name', label: 'Client Name', placeholder: 'Acme Corp' },
      { key: 'client_email', label: 'Client Email', placeholder: 'billing@acme.com', type: 'email' },
      { key: 'invoice_number', label: 'Invoice Number', placeholder: 'INV-001' },
      { key: 'amount', label: 'Amount', placeholder: '$1,500.00', type: 'number' },
      { key: 'due_date', label: 'Due Date', placeholder: '2025-12-31', type: 'date' },
      { key: 'description', label: 'Description', placeholder: 'Brand identity design services' },
    ],
  },
  {
    id: 'quotation',
    name: 'Quotation Generator',
    description: 'Send professional quotes to your clients.',
    icon: FileText,
    color: 'from-indigo-500 to-blue-600',
    fields: [
      { key: 'client_name', label: 'Client Name', placeholder: 'Acme Corp' },
      { key: 'project_name', label: 'Project Name', placeholder: 'Website Redesign' },
      { key: 'quote_number', label: 'Quote Number', placeholder: 'QUO-001' },
      { key: 'amount', label: 'Total Amount', placeholder: '$5,000.00', type: 'number' },
      { key: 'valid_until', label: 'Valid Until', placeholder: '2025-12-31', type: 'date' },
    ],
  },
  {
    id: 'business-card',
    name: 'Business Card',
    description: 'Design on-brand business cards.',
    icon: CreditCard,
    color: 'from-blue-400 to-indigo-400',
    fields: [
      { key: 'full_name', label: 'Full Name', placeholder: 'John Smith' },
      { key: 'title', label: 'Title', placeholder: 'Founder & CEO' },
      { key: 'phone', label: 'Phone', placeholder: '+1 555 0100' },
      { key: 'email', label: 'Email', placeholder: 'john@forgeai.app', type: 'email' },
    ],
  },
  {
    id: 'letterhead',
    name: 'Letterhead',
    description: 'Branded letterhead for official correspondence.',
    icon: FileSignature,
    color: 'from-indigo-400 to-blue-500',
    fields: [
      { key: 'recipient', label: 'Recipient', placeholder: 'Dear valued partner,' },
      { key: 'subject', label: 'Subject', placeholder: 'Partnership Proposal' },
    ],
  },
  {
    id: 'email-signature',
    name: 'Email Signature',
    description: 'Professional email signatures with your brand.',
    icon: Mail,
    color: 'from-blue-500 to-indigo-500',
    fields: [
      { key: 'full_name', label: 'Full Name', placeholder: 'John Smith' },
      { key: 'title', label: 'Title', placeholder: 'Founder & CEO' },
      { key: 'phone', label: 'Phone', placeholder: '+1 555 0100' },
      { key: 'email', label: 'Email', placeholder: 'john@forgeai.app', type: 'email' },
    ],
  },
  {
    id: 'pitch-deck',
    name: 'Pitch Deck',
    description: 'Generate investor-ready pitch deck outlines.',
    icon: Presentation,
    color: 'from-indigo-500 to-blue-600',
    fields: [
      { key: 'company_name', label: 'Company Name', placeholder: 'ForgeAI' },
      { key: 'stage', label: 'Funding Stage', placeholder: 'Seed' },
      { key: 'raise_amount', label: 'Raise Amount', placeholder: '$500K' },
    ],
  },
  {
    id: 'media-kit',
    name: 'Media Kit',
    description: 'Create a professional media kit for PR.',
    icon: Newspaper,
    color: 'from-blue-600 to-indigo-600',
    fields: [
      { key: 'company_name', label: 'Company Name', placeholder: 'ForgeAI' },
      { key: 'press_contact', label: 'Press Contact', placeholder: 'press@forgeai.app' },
    ],
  },
  {
    id: 'brand-presentation',
    name: 'Brand Presentation',
    description: 'Present your brand identity to stakeholders.',
    icon: BookOpen,
    color: 'from-blue-400 to-indigo-400',
    fields: [
      { key: 'audience', label: 'Audience', placeholder: 'Internal Team' },
      { key: 'purpose', label: 'Purpose', placeholder: 'Brand Guidelines Review' },
    ],
  },
];

export default function ToolkitPage() {
  const { currentBusiness } = useWorkspace();
  const { user } = useAuth();
  const [selectedTool, setSelectedTool] = useState<Tool | null>(null);
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);

  if (!currentBusiness) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <div className="text-center">
          <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">Select a business to use the toolkit.</p>
        </div>
      </div>
    );
  }

  const openTool = (tool: Tool) => {
    setSelectedTool(tool);
    setFormData({});
  };

  const handleSave = async () => {
    if (!selectedTool || !currentBusiness || !user) return;
    setSaving(true);
    try {
      const { error } = await supabase.from('toolkit_documents').insert({
        business_id: currentBusiness.id,
        doc_type: selectedTool.id,
        title: `${selectedTool.name} — ${formData.client_name || formData.full_name || formData.company_name || currentBusiness.name}`,
        data: formData,
      });
      if (error) throw error;

      await logActivity({
        userId: user.id,
        businessId: currentBusiness.id,
        module: 'toolkit',
        summary: `Created ${selectedTool.name}`,
        status: 'completed',
      });

      toast.success(`${selectedTool.name} saved successfully.`);
      setSelectedTool(null);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to save document';
      toast.error(msg);
    } finally {
      setSaving(false);
    }
  };

  const handleDownload = (format: 'pdf' | 'png') => {
    toast.success(`Downloading as ${format.toUpperCase()}... (demo)`);
  };

  const handleCopy = () => {
    const text = Object.entries(formData).map(([k, v]) => `${k}: ${v}`).join('\n');
    navigator.clipboard.writeText(text);
    toast.success('Copied to clipboard');
  };

  const docNumber = `${selectedTool?.id.slice(0, 3).toUpperCase()}-${String(Date.now()).slice(-4)}`;

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <h1 className="text-2xl font-bold tracking-tight">Business Toolkit</h1>
        <p className="text-muted-foreground mt-1">
          Generate professional documents for {currentBusiness.name} — all on-brand.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {tools.map((tool, i) => (
          <motion.button
            key={tool.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.04 }}
            onClick={() => openTool(tool)}
            className="group rounded-2xl border bg-card p-5 text-left hover:shadow-lg hover:border-primary/30 transition-all"
          >
            <div className={`h-11 w-11 rounded-xl bg-gradient-to-br ${tool.color} flex items-center justify-center mb-3`}>
              <tool.icon className="h-6 w-6 text-white" />
            </div>
            <h3 className="font-semibold mb-1 group-hover:text-primary transition-colors">{tool.name}</h3>
            <p className="text-sm text-muted-foreground">{tool.description}</p>
          </motion.button>
        ))}
      </div>

      <Dialog open={!!selectedTool} onOpenChange={(open) => { if (!open) setSelectedTool(null); }}>
        <DialogContent className="max-w-2xl w-[95vw] max-h-[90vh] p-0 gap-0 overflow-hidden flex flex-col">
          <DialogHeader className="p-6 border-b shrink-0">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {selectedTool && (
                  <div className={`h-10 w-10 rounded-xl bg-gradient-to-br ${selectedTool.color} flex items-center justify-center`}>
                    <selectedTool.icon className="h-5 w-5 text-white" />
                  </div>
                )}
                <div>
                  <DialogTitle className="text-lg">{selectedTool?.name}</DialogTitle>
                  <p className="text-sm text-muted-foreground">{currentBusiness.name}</p>
                </div>
              </div>
              <Badge variant="secondary">{docNumber}</Badge>
            </div>
          </DialogHeader>

          <ScrollArea className="flex-1 min-h-0">
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <span className="text-muted-foreground">Date</span>
                  <p className="font-medium">{new Date().toLocaleDateString()}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Status</span>
                  <p className="font-medium"><Badge variant="outline" className="text-xs">Draft</Badge></p>
                </div>
              </div>

              <div className="h-px bg-border" />

              {selectedTool?.fields.map((field) => (
                <div key={field.key} className="space-y-2">
                  <Label htmlFor={field.key}>{field.label}</Label>
                  <Input
                    id={field.key}
                    type={field.type || 'text'}
                    placeholder={field.placeholder}
                    value={formData[field.key] || ''}
                    onChange={(e) => setFormData(prev => ({ ...prev, [field.key]: e.target.value }))}
                  />
                </div>
              ))}
            </div>
          </ScrollArea>

          <DialogFooter className="p-4 border-t shrink-0 bg-muted/30">
            <div className="flex flex-wrap items-center gap-2 w-full">
              <Button variant="outline" size="sm" onClick={handleCopy} className="mr-auto">
                <Copy className="h-4 w-4 mr-2" />
                Copy
              </Button>
              <Button variant="outline" size="sm" onClick={() => handleDownload('pdf')} disabled={!selectedTool}>
                <Download className="h-4 w-4 mr-2" />
                PDF
              </Button>
              <Button variant="outline" size="sm" onClick={() => handleDownload('png')} disabled={!selectedTool}>
                <Download className="h-4 w-4 mr-2" />
                PNG
              </Button>
              <Button size="sm" onClick={handleSave} disabled={saving}>
                <Check className="h-4 w-4 mr-2" />
                {saving ? 'Saving...' : 'Save'}
              </Button>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
