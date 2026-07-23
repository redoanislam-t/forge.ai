import {
  Sparkles,
  Palette,
  Briefcase,
  TrendingUp,
  Users,
  MessageSquare,
  Settings,
  Brain,
  History,
  type LucideIcon,
} from 'lucide-react';

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  description: string;
}

export const navItems: NavItem[] = [
  { label: 'Overview', href: '/dashboard', icon: TrendingUp, description: 'Growth scores and analytics' },
  { label: 'Brand DNA', href: '/dashboard/brand-dna', icon: Sparkles, description: 'AI-generated brand strategy' },
  { label: 'Brand Identity', href: '/dashboard/brand-identity', icon: Palette, description: 'Logos, colors, typography' },
  { label: 'Business Toolkit', href: '/dashboard/toolkit', icon: Briefcase, description: 'Invoices, quotes, pitch decks' },
  { label: 'AI Team', href: '/dashboard/ai-team', icon: Users, description: 'Chat with AI specialists' },
  { label: 'Memory', href: '/dashboard/memory', icon: Brain, description: 'View and manage AI memory' },
  { label: 'History', href: '/dashboard/history', icon: History, description: 'Activity timeline and logs' },
  { label: 'Settings', href: '/dashboard/settings', icon: Settings, description: 'Account and workspace settings' },
];

export interface AISpecialist {
  id: string;
  name: string;
  role: string;
  icon: LucideIcon;
  color: string;
  description: string;
  expertise: string[];
}

export const aiSpecialists: AISpecialist[] = [
  { id: 'creative-director', name: 'Aria', role: 'Creative Director', icon: Sparkles, color: 'from-blue-500 to-indigo-500', description: 'Oversees all creative decisions and ensures brand consistency.', expertise: ['Creative Strategy', 'Art Direction', 'Brand Storytelling'] },
  { id: 'brand-strategist', name: 'Marcus', role: 'Brand Strategist', icon: TrendingUp, color: 'from-indigo-500 to-blue-600', description: 'Crafts your brand positioning, messaging, and market strategy.', expertise: ['Positioning', 'Market Research', 'Brand Architecture'] },
  { id: 'logo-designer', name: 'Luna', role: 'Logo Designer', icon: Palette, color: 'from-blue-400 to-indigo-400', description: 'Designs distinctive logo concepts that capture your essence.', expertise: ['Logo Design', 'Icon Design', 'Visual Marks'] },
  { id: 'social-media-manager', name: 'Diego', role: 'Social Media Manager', icon: MessageSquare, color: 'from-indigo-400 to-blue-500', description: 'Plans and creates content that grows your social presence.', expertise: ['Content Strategy', 'Community Management', 'Trend Analysis'] },
  { id: 'copywriter', name: 'Sophie', role: 'Copywriter', icon: MessageSquare, color: 'from-blue-500 to-indigo-600', description: 'Writes compelling copy that converts and resonates.', expertise: ['Copywriting', 'Storytelling', 'SEO Copy'] },
  { id: 'seo-expert', name: 'Kai', role: 'SEO Expert', icon: TrendingUp, color: 'from-indigo-500 to-blue-500', description: 'Optimizes your content and site for search visibility.', expertise: ['Technical SEO', 'Content SEO', 'Link Strategy'] },
  { id: 'business-consultant', name: 'Jordan', role: 'Business Consultant', icon: Briefcase, color: 'from-blue-600 to-indigo-600', description: 'Advises on business model, operations, and growth.', expertise: ['Business Strategy', 'Operations', 'Growth Planning'] },
  { id: 'website-designer', name: 'Maya', role: 'Website Designer', icon: Palette, color: 'from-blue-500 to-indigo-500', description: 'Designs and builds beautiful, high-converting websites.', expertise: ['UX Design', 'Web Design', 'Conversion Optimization'] },
  { id: 'packaging-designer', name: 'Eli', role: 'Packaging Designer', icon: Briefcase, color: 'from-indigo-400 to-blue-400', description: 'Creates packaging that stands out on shelves and inboxes.', expertise: ['Packaging Design', 'Materials', 'Retail Strategy'] },
  { id: 'finance-advisor', name: 'Nora', role: 'Finance Advisor', icon: TrendingUp, color: 'from-blue-500 to-indigo-500', description: 'Guides your financial planning, pricing, and profitability.', expertise: ['Financial Planning', 'Pricing Strategy', 'Cash Flow'] },
];

export interface PricingPlan {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
  badge?: string;
}

export const pricingPlans: PricingPlan[] = [
  {
    name: 'Free',
    price: '$0',
    period: 'forever',
    description: 'Explore ForgeAI and build your first brand DNA.',
    features: [
      '1 business workspace',
      'Brand DNA generation',
      'Basic brand identity',
      '5 AI conversations / month',
      'Community support',
    ],
    cta: 'Start Free',
  },
  {
    name: 'Starter',
    price: '$29',
    period: 'per month',
    description: 'Everything you need to launch a complete brand.',
    features: [
      '3 business workspaces',
      'Full Brand DNA + Identity',
      'Business toolkit basics',
      '50 AI conversations / month',
      'Email support',
    ],
    cta: 'Start 14-Day Trial',
    highlighted: true,
    badge: 'Most Popular',
  },
  {
    name: 'Pro',
    price: '$79',
    period: 'per month',
    description: 'For founders who want to move fast and look pro.',
    features: [
      '10 business workspaces',
      'Everything in Starter',
      'Complete business toolkit',
      'Unlimited AI conversations',
      'Brand Book PDF export',
      'Priority support',
    ],
    cta: 'Start 14-Day Trial',
  },
  {
    name: 'Agency',
    price: '$199',
    period: 'per month',
    description: 'Built for agencies managing multiple brands.',
    features: [
      'Unlimited workspaces',
      'Everything in Pro',
      'Team collaboration (5 seats)',
      'White-label exports',
      'Client management',
      'Advanced analytics',
      'API access',
      'Dedicated support',
    ],
    cta: 'Contact Sales',
  },
];

export interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
  color: string;
}

export const features: Feature[] = [
  { icon: Sparkles, title: 'Brand DNA Engine', description: 'AI conducts an intelligent interview, then generates your complete brand strategy — mission, vision, values, positioning, SWOT, and customer personas.', color: 'text-blue-500' },
  { icon: Palette, title: 'Visual Identity Studio', description: 'Get logo concepts, color palettes, typography systems, icon styles, and a complete brand book — ready to download as PDF.', color: 'text-indigo-500' },
  { icon: Briefcase, title: 'Business Toolkit', description: 'Create invoices, quotations, business cards, letterheads, email signatures, pitch decks, and media kits — all on-brand.', color: 'text-blue-600' },
  { icon: Users, title: 'AI Team', description: 'Chat with 10 AI specialists or use Agency Mode for collaborative recommendations. Every conversation is saved automatically.', color: 'text-indigo-400' },
  { icon: Brain, title: 'Long-Term Memory', description: 'The AI remembers your business, brand, voice, competitors, and every conversation. Each business has independent memory.', color: 'text-blue-400' },
  { icon: TrendingUp, title: 'Growth Dashboard', description: 'Track your Brand Score, Marketing Score, SEO Score, and Consistency Score. Get weekly tasks and monthly goals powered by AI.', color: 'text-indigo-600' },
];

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  quote: string;
  avatar: string;
}

export const testimonials: Testimonial[] = [
  { name: 'Sarah Chen', role: 'Founder', company: 'Bloom Skincare', quote: 'ForgeAI replaced our entire agency. We launched our brand in a weekend — strategy, identity, everything. It felt like having a team of ten.', avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop' },
  { name: 'Marcus Johnson', role: 'CEO', company: 'FitForge Gym', quote: 'The AI interview was shockingly good. It asked questions our $15k agency never did. The brand DNA it produced was better than what we paid for.', avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop' },
  { name: 'Priya Patel', role: 'Solopreneur', company: 'Patel Legal', quote: 'As a solo lawyer, I could never afford a brand agency. ForgeAI gave me a professional identity and business toolkit for less than my coffee budget.', avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop' },
  { name: 'Tom Rivera', role: 'Co-founder', company: 'Rivera Coffee Co.', quote: 'The AI Team feature is genius. I talked to the brand strategist, then the designer, and they were consistent. Like a real agency, but instant.', avatar: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop' },
];

export interface Stat {
  value: string;
  label: string;
}

export const stats: Stat[] = [
  { value: '50K+', label: 'Brands Built' },
  { value: '2M+', label: 'AI Conversations' },
  { value: '180+', label: 'Countries' },
  { value: '99.9%', label: 'Uptime' },
];

export interface Step {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export const howItWorks: Step[] = [
  { number: '01', title: 'Answer a few questions', description: 'Our AI asks intelligent questions about your business, audience, and goals — just like a real agency brief.', icon: MessageSquare },
  { number: '02', title: 'AI builds your brand', description: 'Get a complete Brand DNA, visual identity, and business toolkit — generated in seconds, not weeks.', icon: Sparkles },
  { number: '03', title: 'Chat with your AI team', description: 'Talk to individual specialists or use Agency Mode. Every AI remembers your brand for perfect consistency.', icon: Users },
  { number: '04', title: 'Launch and grow', description: 'Export your brand book, generate business documents, and track your growth scores.', icon: TrendingUp },
];

export interface FAQ {
  question: string;
  answer: string;
}

export const faqs: FAQ[] = [
  { question: 'What is ForgeAI?', answer: 'ForgeAI is an AI Brand Operating System that helps entrepreneurs, startups, and small businesses build their entire brand — strategy, identity, and business tools — without hiring an agency.' },
  { question: 'How does the AI interview work?', answer: 'When you create a business, our AI asks you a series of intelligent questions about your industry, audience, positioning, and goals. Your answers are used to generate a complete Brand DNA and visual identity tailored to your business.' },
  { question: 'What is Agency Mode?', answer: 'Agency Mode lets you chat with all AI specialists at once. Instead of talking to one expert, the entire team collaborates to give you a unified, comprehensive recommendation.' },
  { question: 'Does the AI remember my brand?', answer: 'Yes. ForgeAI maintains a permanent brand memory — your colors, fonts, voice, logo, target audience, and all generated assets are remembered across every conversation and session for complete consistency. Each business has its own independent memory.' },
  { question: 'Can I export my brand assets?', answer: 'Absolutely. You can export your Brand Book as PDF, download logo concepts, and generate professional documents like invoices and pitch decks.' },
  { question: 'Is there a free plan?', answer: 'Yes. Our Free plan lets you create one business workspace, generate Brand DNA, and have 5 AI conversations per month — no credit card required. Upgrade anytime as you grow.' },
];
