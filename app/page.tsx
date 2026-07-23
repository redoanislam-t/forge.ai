'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Atom,
  Check,
  Star,
  Zap,
  Shield,
  ChevronDown,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/theme-toggle';
import { CTASection } from '@/components/landing/cta-section';
import {
  features,
  pricingPlans,
  testimonials,
  stats,
  aiSpecialists,
  howItWorks,
  faqs,
} from '@/lib/constants';
export default function LandingPage() {
  const [openFaq, setOpenFaq] = useState<string>('');

  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-border/50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-xl bg-primary flex items-center justify-center">
              <Atom className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-lg tracking-tight">ForgeAI</span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <Link href="/#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Features</Link>
            <Link href="/#how-it-works" className="text-sm text-muted-foreground hover:text-foreground transition-colors">How It Works</Link>
            <Link href="/#ai-team" className="text-sm text-muted-foreground hover:text-foreground transition-colors">AI Team</Link>
            <Link href="/#pricing" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Pricing</Link>
            <Link href="/#faq" className="text-sm text-muted-foreground hover:text-foreground transition-colors">FAQ</Link>
          </div>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link href="/login"><Button variant="ghost" size="sm">Sign In</Button></Link>
            <Link href="/signup">
              <Button size="sm" className="group">
                Get Started
                <ArrowRight className="ml-1.5 h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-40 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-20" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-primary/12 rounded-full blur-[140px] animate-pulse-glow" />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-8"
          >
            <span className="flex h-2 w-2 rounded-full bg-success animate-pulse" />
            <span className="text-sm text-muted-foreground">Your AI Brand Operating System</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-7xl font-display font-bold tracking-tight text-balance mb-6 leading-[1.05]"
          >
            Build Your Entire
            <br />
            Brand with AI.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto text-balance leading-relaxed"
          >
            ForgeAI helps entrepreneurs create logos, brand identities,
            and business tools — all from one intelligent workspace.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <Link href="/signup">
              <Button size="lg" className="group h-12 px-10 text-base glow">
                Start Building Free
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button variant="outline" size="lg" className="h-12 px-10 text-base">Explore Demo</Button>
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl md:text-4xl font-display font-bold text-foreground">{stat.value}</div>
                <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Dashboard Preview */}
      <section className="px-6 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl mx-auto"
        >
          <div className="relative rounded-2xl glass-card p-2 soft-shadow">
            <div className="rounded-xl bg-card overflow-hidden border border-border/50">
              <div className="h-10 border-b border-border/50 flex items-center px-4 gap-2">
                <div className="h-3 w-3 rounded-full bg-muted-foreground/30" />
                <div className="h-3 w-3 rounded-full bg-muted-foreground/30" />
                <div className="h-3 w-3 rounded-full bg-muted-foreground/30" />
                <div className="ml-4 text-xs text-muted-foreground font-mono">forgeai.app/dashboard</div>
              </div>
              <div className="grid grid-cols-12 min-h-[400px]">
                <div className="col-span-3 border-r border-border/50 p-4 space-y-1.5">
                  {['Overview', 'Brand DNA', 'Identity', 'Toolkit', 'AI Team', 'Memory', 'History'].map((item, i) => (
                    <div key={item} className={`px-3 py-2 rounded-lg text-sm ${i === 0 ? 'bg-primary/10 text-primary font-medium' : 'text-muted-foreground'}`}>{item}</div>
                  ))}
                </div>
                <div className="col-span-9 p-6 space-y-4">
                  <div className="text-lg font-display font-semibold">Good morning, Founder</div>
                  <div className="grid grid-cols-4 gap-3">
                    {[{ label: 'Brand Score', value: '78' }, { label: 'Marketing', value: '65' }, { label: 'SEO', value: '52' }, { label: 'Consistency', value: '84' }].map((s) => (
                      <div key={s.label} className="rounded-xl border border-border/50 p-3">
                        <div className="text-xs text-muted-foreground">{s.label}</div>
                        <div className="text-2xl font-bold text-primary">{s.value}</div>
                      </div>
                    ))}
                  </div>
                  <div className="rounded-xl border border-border/50 p-4 space-y-2">
                    <div className="text-sm font-medium">Weekly Tasks</div>
                    {['Complete brand identity', 'Publish 3 posts', 'Set up landing page'].map((t) => (
                      <div key={t} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <div className="h-4 w-4 rounded border border-border" />
                        {t}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-4">
              <Zap className="h-4 w-4 text-primary" />
              <span className="text-sm text-muted-foreground">Everything you need</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight text-balance mb-4">
              One workspace. Your entire brand.
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Six powerful modules that replace an entire creative agency and consultancy.
              Each one powered by specialized AI.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group relative rounded-2xl glass-card p-6 hover:border-primary/30 transition-all duration-300 hover:-translate-y-0.5"
              >
                <div className="h-11 w-11 rounded-xl bg-primary/8 flex items-center justify-center mb-4 transition-transform group-hover:scale-105">
                  <feature.icon className={`h-5 w-5 ${feature.color}`} />
                </div>
                <h3 className="text-lg font-display font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight text-balance mb-4">
              How it works
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From zero to a complete brand in four simple steps.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {howItWorks.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative rounded-2xl glass-card p-6"
              >
                <div className="text-xs font-mono text-primary mb-4">{step.number}</div>
                <div className="h-10 w-10 rounded-xl bg-primary/8 flex items-center justify-center mb-4">
                  <step.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-display font-semibold mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Team */}
      <section id="ai-team" className="py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/4 to-transparent" />
        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-4">
              <Atom className="h-4 w-4 text-primary" />
              <span className="text-sm text-muted-foreground">Your AI Agency</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight text-balance mb-4">
              Meet your AI team.
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Not one chatbot — a team of specialized AI experts. Talk to each one individually,
              or use Agency Mode for unified recommendations.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {aiSpecialists.map((specialist, i) => (
              <motion.div
                key={specialist.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="group rounded-2xl glass-card p-5 hover:border-primary/30 transition-all hover:-translate-y-0.5"
              >
                <div className={`h-11 w-11 rounded-xl bg-gradient-to-br ${specialist.color} flex items-center justify-center mb-3 transition-transform group-hover:scale-105`}>
                  <specialist.icon className="h-5 w-5 text-white" />
                </div>
                <div className="font-display font-semibold text-sm">{specialist.name}</div>
                <div className="text-xs text-muted-foreground mb-2">{specialist.role}</div>
                <p className="text-xs text-muted-foreground leading-relaxed">{specialist.description}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-8 text-center"
          >
            <div className="inline-flex items-center gap-3 px-6 py-3.5 rounded-2xl glass-card border-primary/20">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <Atom className="h-5 w-5 text-white" />
              </div>
              <div className="text-left">
                <div className="font-display font-semibold text-sm">Agency Mode</div>
                <div className="text-xs text-muted-foreground">All experts collaborate on one answer</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-4">
              <Star className="h-4 w-4 text-primary" />
              <span className="text-sm text-muted-foreground">Loved by founders</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight text-balance mb-4">
              Don't take our word for it.
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-5">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="rounded-2xl glass-card p-6"
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} className="h-4 w-4 text-primary" fill="hsl(var(--primary))" />
                  ))}
                </div>
                <p className="text-base leading-relaxed mb-6">&ldquo;{t.quote}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <img src={t.avatar} alt={t.name} className="h-10 w-10 rounded-full object-cover" />
                  <div>
                    <div className="font-medium text-sm">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.role}, {t.company}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/4 to-transparent" />
        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-4">
              <Shield className="h-4 w-4 text-primary" />
              <span className="text-sm text-muted-foreground">Simple pricing</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight text-balance mb-4">
              Start free. Upgrade when you grow.
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              No hidden fees. Cancel anytime. Every plan includes the full AI Brand OS.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {pricingPlans.map((plan, i) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className={`relative rounded-2xl p-6 glass-card ${plan.highlighted ? 'border-primary/40 soft-shadow' : ''}`}
              >
                {plan.badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-medium">
                    {plan.badge}
                  </div>
                )}
                <div className="font-display font-semibold text-lg mb-1">{plan.name}</div>
                <div className="text-sm text-muted-foreground mb-4">{plan.description}</div>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-4xl font-display font-bold">{plan.price}</span>
                  <span className="text-sm text-muted-foreground">/{plan.period}</span>
                </div>
                <ul className="space-y-2.5 mb-6">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm">
                      <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">{f}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/signup">
                  <Button className="w-full" variant={plan.highlighted ? 'default' : 'outline'}>{plan.cta}</Button>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight text-balance mb-4">
              Frequently asked questions
            </h2>
            <p className="text-lg text-muted-foreground">
              Everything you need to know about ForgeAI.
            </p>
          </motion.div>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="rounded-xl glass-card overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === String(i) ? '' : String(i))}
                  className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-muted/30 transition-colors"
                >
                  <span className="font-medium text-sm">{faq.question}</span>
                  <ChevronDown className={`h-4 w-4 text-muted-foreground flex-shrink-0 transition-transform ${openFaq === String(i) ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === String(i) && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="px-5 pb-4"
                  >
                    <p className="text-sm text-muted-foreground leading-relaxed">{faq.answer}</p>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection />

      {/* Footer */}
      <footer className="border-t border-border/50 py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2.5">
              <div className="h-8 w-8 rounded-xl bg-primary flex items-center justify-center">
                <Atom className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="font-display font-bold text-lg tracking-tight">ForgeAI</span>
            </div>
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <Link href="/#features">Features</Link>
              <Link href="/#how-it-works">How It Works</Link>
              <Link href="/#pricing">Pricing</Link>
              <Link href="/#faq">FAQ</Link>
              <Link href="/dashboard">Dashboard</Link>
              <Link href="/login">Sign In</Link>
            </div>
            <div className="text-sm text-muted-foreground">
              © 2026 ForgeAI. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
