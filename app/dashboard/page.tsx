'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  TrendingUp,
  Sparkles,
  Search,
  Palette,
  CheckCircle2,
  Circle,
  Target,
  ArrowUpRight,
  Plus,
  Brain,
  History,
} from 'lucide-react';
import { useWorkspace } from '@/components/workspace-provider';
import { useAuth } from '@/components/auth-provider';
import { generateGrowthData, type GrowthData } from '@/lib/brand-engine';
import { getActivityHistory } from '@/lib/activity-logger';
import type { ActivityHistory as ActivityItem } from '@/types/database';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

export default function DashboardOverview() {
  const { currentBusiness } = useWorkspace();
  const { user } = useAuth();
  const [growth, setGrowth] = useState<GrowthData | null>(null);
  const [recentActivity, setRecentActivity] = useState<ActivityItem[]>([]);

  useEffect(() => {
    if (currentBusiness) {
      setGrowth(generateGrowthData(currentBusiness));
    }
  }, [currentBusiness]);

  useEffect(() => {
    if (user) {
      getActivityHistory(user.id, { limit: 5 }).then(setRecentActivity);
    }
  }, [user]);

  if (!currentBusiness || !growth) return null;

  const scores = [
    { label: 'Brand Score', value: growth.brand_score, icon: Palette, color: 'text-blue-500', bg: 'bg-blue-500/10' },
    { label: 'Marketing Score', value: growth.marketing_score, icon: TrendingUp, color: 'text-orange-500', bg: 'bg-orange-500/10' },
    { label: 'SEO Score', value: growth.seo_score, icon: Search, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
    { label: 'Consistency Score', value: growth.consistency_score, icon: Sparkles, color: 'text-violet-500', bg: 'bg-violet-500/10' },
  ];

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl font-display font-bold">
            Good morning, {currentBusiness.name}
          </h1>
          <p className="text-muted-foreground mt-1">
            Here's your brand health overview and AI-recommended next steps.
          </p>
        </div>
        <Link href="/dashboard/ai-team">
          <Button className="group">
            <Sparkles className="h-4 w-4 mr-2 group-hover:rotate-12 transition-transform" />
            Ask AI Team
          </Button>
        </Link>
      </motion.div>

      {/* Score Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {scores.map((score, i) => (
          <motion.div
            key={score.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="p-5 hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-3">
                <div className={`h-10 w-10 rounded-xl ${score.bg} flex items-center justify-center`}>
                  <score.icon className={`h-5 w-5 ${score.color}`} />
                </div>
                <span className="text-xs text-muted-foreground flex items-center gap-1">
                  <ArrowUpRight className="h-3 w-3 text-success" />
                  +{(score.value % 10) + 2}%
                </span>
              </div>
              <div className={`text-3xl font-display font-bold ${score.color}`}>{score.value}</div>
              <div className="text-sm text-muted-foreground mt-1">{score.label}</div>
              <Progress value={score.value} className="mt-3 h-1.5" />
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Weekly Tasks */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-lg font-display font-semibold">Weekly Tasks</h2>
                <p className="text-sm text-muted-foreground">AI-recommended actions for this week</p>
              </div>
              <Target className="h-5 w-5 text-muted-foreground" />
            </div>
            <div className="space-y-3">
              {growth.weekly_tasks.map((task, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 p-3 rounded-xl hover:bg-muted/50 transition-colors group cursor-pointer"
                >
                  <Circle className="h-5 w-5 text-muted-foreground mt-0.5 group-hover:text-primary transition-colors" />
                  <div className="flex-1">
                    <div className="text-sm font-medium">{task.task}</div>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs px-2 py-0.5 rounded-full bg-muted text-muted-foreground">
                        {task.category}
                      </span>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${
                        task.priority === 'High'
                          ? 'bg-destructive/10 text-destructive'
                          : task.priority === 'Medium'
                          ? 'bg-warning/10 text-warning'
                          : 'bg-muted text-muted-foreground'
                      }`}>
                        {task.priority}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Monthly Goals */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-lg font-display font-semibold">Monthly Goals</h2>
                <p className="text-sm text-muted-foreground">Track your progress this month</p>
              </div>
              <TrendingUp className="h-5 w-5 text-muted-foreground" />
            </div>
            <div className="space-y-4">
              {growth.monthly_goals.map((goal, i) => (
                <div key={i}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm font-medium">{goal.goal}</span>
                    <span className="text-xs text-muted-foreground">{goal.target} {goal.metric}</span>
                  </div>
                  <Progress value={Math.min((i + 1) * 22, 100)} className="h-2" />
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <h2 className="text-lg font-display font-semibold mb-4">Quick Actions</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { label: 'Generate Brand DNA', href: '/dashboard/brand-dna', icon: Sparkles, color: 'from-blue-500 to-cyan-500' },
            { label: 'Create Brand Identity', href: '/dashboard/brand-identity', icon: Palette, color: 'from-indigo-500 to-blue-500' },
            { label: 'Manage AI Memory', href: '/dashboard/memory', icon: Brain, color: 'from-blue-500 to-indigo-500' },
            { label: 'View History', href: '/dashboard/history', icon: History, color: 'from-cyan-500 to-blue-500' },
            { label: 'Business Toolkit', href: '/dashboard/toolkit', icon: CheckCircle2, color: 'from-emerald-500 to-teal-500' },
            { label: 'Chat with AI Team', href: '/dashboard/ai-team', icon: Plus, color: 'from-blue-500 to-indigo-500' },
          ].map((action) => (
            <Link key={action.href} href={action.href}>
              <Card className="p-4 flex items-center gap-3 hover:shadow-lg hover:-translate-y-0.5 transition-all cursor-pointer">
                <div className={`h-10 w-10 rounded-xl bg-gradient-to-br ${action.color} flex items-center justify-center flex-shrink-0`}>
                  <action.icon className="h-5 w-5 text-white" />
                </div>
                <span className="text-sm font-medium">{action.label}</span>
              </Card>
            </Link>
          ))}
        </div>
      </motion.div>

      {/* Recent Activity */}
      {recentActivity.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-display font-semibold">Recent Activity</h2>
            <Link href="/dashboard/history">
              <Button variant="ghost" size="sm" className="text-muted-foreground">
                View all
                <ArrowUpRight className="h-4 w-4 ml-1" />
              </Button>
            </Link>
          </div>
          <Card className="p-4 space-y-2">
            {recentActivity.map((item) => (
              <div key={item.id} className="flex items-center gap-3 py-2 border-b last:border-0">
                <div className="h-8 w-8 rounded-lg bg-muted flex items-center justify-center shrink-0">
                  <History className="h-4 w-4 text-muted-foreground" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{item.summary}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <Badge variant="secondary" className="text-xs">{item.module.replace(/-/g, ' ')}</Badge>
                    {item.specialist && <span className="text-xs text-muted-foreground">{item.specialist}</span>}
                  </div>
                </div>
                <span className="text-xs text-muted-foreground shrink-0">
                  {new Date(item.created_at).toLocaleDateString()}
                </span>
              </div>
            ))}
          </Card>
        </motion.div>
      )}
    </div>
  );
}
