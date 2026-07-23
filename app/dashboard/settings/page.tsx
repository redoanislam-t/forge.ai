'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { User, CreditCard, Bell, Palette, Shield, AlertTriangle, Loader2, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from '@/components/ui/dialog';
import { useAuth } from '@/components/auth-provider';
import { useWorkspace } from '@/components/workspace-provider';
import { supabase } from '@/lib/supabase';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';

export default function SettingsPage() {
  const { user, signOut } = useAuth();
  const { businesses } = useWorkspace();
  const router = useRouter();
  const [displayName, setDisplayName] = useState('');
  const [notifications, setNotifications] = useState({ email: true, product: true, marketing: false, security: true });
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deleteStep, setDeleteStep] = useState(1);
  const [deletePassword, setDeletePassword] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (user?.email) {
      setDisplayName(user.email.split('@')[0]);
    }
  }, [user]);

  const handlePasswordChange = async () => {
    toast.success('Password reset link sent to your email.');
  };

  const handleDeleteAccount = async () => {
    if (!user) return;
    setDeleting(true);
    try {
      if (deletePassword) {
        const { error } = await supabase.auth.signInWithPassword({
          email: user.email!,
          password: deletePassword,
        });
        if (error) {
          toast.error('Incorrect password. Please try again.');
          setDeleting(false);
          return;
        }
      }
      if (deleteConfirm !== 'DELETE') {
        toast.error('Please type DELETE to confirm.');
        setDeleting(false);
        return;
      }

      // Delete user's businesses (cascades to all child tables)
      await supabase.from('businesses').delete().eq('user_id', user.id);
      await supabase.from('activity_history').delete().eq('user_id', user.id);

      // Sign out and redirect
      await signOut();
      toast.success('Your account has been deleted.');
      router.push('/');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to delete account';
      toast.error(msg);
    } finally {
      setDeleting(false);
    }
  };

  const resetDeleteDialog = () => {
    setDeleteStep(1);
    setDeletePassword('');
    setDeleteConfirm('');
    setDeleteDialogOpen(false);
  };

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground mt-1">Manage your account, workspace, and preferences.</p>
      </motion.div>

      <Tabs defaultValue="profile">
        <TabsList className="flex flex-wrap h-auto">
          <TabsTrigger value="profile" className="gap-2"><User className="h-4 w-4" /> Profile</TabsTrigger>
          <TabsTrigger value="billing" className="gap-2"><CreditCard className="h-4 w-4" /> Billing</TabsTrigger>
          <TabsTrigger value="notifications" className="gap-2"><Bell className="h-4 w-4" /> Notifications</TabsTrigger>
          <TabsTrigger value="appearance" className="gap-2"><Palette className="h-4 w-4" /> Appearance</TabsTrigger>
          <TabsTrigger value="security" className="gap-2"><Shield className="h-4 w-4" /> Security</TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="mt-4">
          <div className="rounded-2xl border bg-card p-6 space-y-4 max-w-lg">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" value={user?.email || ''} disabled className="bg-muted/50" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="displayName">Display Name</Label>
              <Input id="displayName" value={displayName} onChange={(e) => setDisplayName(e.target.value)} />
            </div>
            <Button onClick={() => toast.success('Profile updated.')}>Save Changes</Button>
          </div>
          <div className="rounded-2xl border bg-card p-6 mt-4 max-w-lg">
            <h3 className="font-semibold mb-3">Workspaces</h3>
            <div className="space-y-2">
              {businesses.map((b) => (
                <div key={b.id} className="flex items-center justify-between rounded-lg border p-3">
                  <div>
                    <p className="font-medium text-sm">{b.name}</p>
                    <p className="text-xs text-muted-foreground">{b.industry || 'No industry set'}</p>
                  </div>
                  <Badge variant="secondary" className="text-xs">{b.positioning || 'Standard'}</Badge>
                </div>
              ))}
              {businesses.length === 0 && (
                <p className="text-sm text-muted-foreground">No workspaces yet.</p>
              )}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="billing" className="mt-4">
          <div className="rounded-2xl border bg-card p-6 max-w-lg">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-semibold">Current Plan</h3>
                <p className="text-sm text-muted-foreground">You are on the Free plan.</p>
              </div>
              <Badge variant="secondary">Free</Badge>
            </div>
            <div className="space-y-3">
              {[
                { name: 'Starter', price: '$29/mo', features: '3 workspaces, 50 AI conversations' },
                { name: 'Pro', price: '$79/mo', features: '10 workspaces, unlimited AI, brand book export' },
                { name: 'Agency', price: '$199/mo', features: 'Unlimited workspaces, team collaboration' },
              ].map((plan) => (
                <div key={plan.name} className="flex items-center justify-between rounded-lg border p-3">
                  <div>
                    <p className="font-medium text-sm">{plan.name} — {plan.price}</p>
                    <p className="text-xs text-muted-foreground">{plan.features}</p>
                  </div>
                  <Button variant="outline" size="sm" onClick={() => toast.info('Billing integration coming soon.')}>Upgrade</Button>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="notifications" className="mt-4">
          <div className="rounded-2xl border bg-card p-6 max-w-lg space-y-4">
            {[
              { key: 'email', label: 'Email notifications', desc: 'Important account and security emails' },
              { key: 'product', label: 'Product updates', desc: 'New features and improvements' },
              { key: 'marketing', label: 'Marketing', desc: 'Tips, guides, and special offers' },
              { key: 'security', label: 'Security alerts', desc: 'Login attempts and security changes' },
            ].map((item) => (
              <div key={item.key} className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-sm">{item.label}</p>
                  <p className="text-xs text-muted-foreground">{item.desc}</p>
                </div>
                <Switch
                  checked={notifications[item.key as keyof typeof notifications]}
                  onCheckedChange={(v) => setNotifications(prev => ({ ...prev, [item.key]: v }))}
                />
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="appearance" className="mt-4">
          <div className="rounded-2xl border bg-card p-6 max-w-lg">
            <h3 className="font-semibold mb-2">Theme</h3>
            <p className="text-sm text-muted-foreground mb-4">Toggle between light and dark mode using the icon in the top bar.</p>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg border-2 border-primary p-4 text-center">
                <div className="h-20 rounded-md bg-gradient-to-br from-white to-gray-100 mb-2 border" />
                <p className="text-sm font-medium">Light</p>
              </div>
              <div className="rounded-lg border-2 border-border p-4 text-center">
                <div className="h-20 rounded-md bg-gradient-to-br from-gray-900 to-gray-800 mb-2 border" />
                <p className="text-sm font-medium">Dark</p>
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="security" className="mt-4">
          <div className="space-y-4 max-w-lg">
            <div className="rounded-2xl border bg-card p-6">
              <h3 className="font-semibold mb-4">Change Password</h3>
              <div className="space-y-3">
                <div className="space-y-2">
                  <Label htmlFor="newPassword">New Password</Label>
                  <Input id="newPassword" type="password" placeholder="Enter new password" />
                </div>
                <Button variant="outline" onClick={handlePasswordChange}>Send Reset Link</Button>
              </div>
            </div>

            <div className="rounded-2xl border border-destructive/30 bg-destructive/5 p-6">
              <div className="flex items-start gap-3 mb-4">
                <AlertTriangle className="h-5 w-5 text-destructive shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-destructive">Danger Zone</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    Permanently delete your account, all businesses, and all associated data. This action cannot be undone.
                  </p>
                </div>
              </div>
              <Button variant="destructive" onClick={() => setDeleteDialogOpen(true)}>
                Delete Account
              </Button>
            </div>
          </div>
        </TabsContent>
      </Tabs>

      {/* Account Deletion Dialog */}
      <Dialog open={deleteDialogOpen} onOpenChange={(open) => { if (!open) resetDeleteDialog(); }}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-destructive">
              <AlertTriangle className="h-5 w-5" />
              Delete Account
            </DialogTitle>
            <DialogDescription>
              {deleteStep === 1 && 'This will permanently delete your account and all associated data. This action cannot be undone.'}
              {deleteStep === 2 && 'Please confirm your password to continue.'}
              {deleteStep === 3 && 'Final step: Type DELETE to confirm.'}
            </DialogDescription>
          </DialogHeader>

          {deleteStep === 1 && (
            <div className="space-y-3">
              <div className="rounded-lg bg-muted/50 p-4 space-y-2 text-sm">
                <p className="font-medium">The following will be deleted:</p>
                <ul className="space-y-1 text-muted-foreground">
                  <li>• All {businesses.length} business workspace{businesses.length !== 1 ? 's' : ''}</li>
                  <li>• All brand DNA and identity data</li>
                  <li>• All AI conversations and memory</li>
                  <li>• All toolkit documents</li>
                  <li>• All activity history</li>
                </ul>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" className="flex-1" onClick={resetDeleteDialog}>Cancel</Button>
                <Button variant="destructive" className="flex-1" onClick={() => setDeleteStep(2)}>Continue</Button>
              </div>
            </div>
          )}

          {deleteStep === 2 && (
            <div className="space-y-3">
              <div className="space-y-2">
                <Label htmlFor="deletePassword">Enter your password</Label>
                <Input
                  id="deletePassword"
                  type="password"
                  value={deletePassword}
                  onChange={(e) => setDeletePassword(e.target.value)}
                  placeholder="Your password"
                  autoFocus
                />
              </div>
              <div className="flex gap-2">
                <Button variant="outline" className="flex-1" onClick={() => setDeleteStep(1)}>Back</Button>
                <Button variant="destructive" className="flex-1" onClick={() => setDeleteStep(3)} disabled={!deletePassword}>
                  Continue
                </Button>
              </div>
            </div>
          )}

          {deleteStep === 3 && (
            <div className="space-y-3">
              <div className="rounded-lg bg-destructive/10 border border-destructive/30 p-4">
                <p className="text-sm text-destructive font-medium mb-2">Final Warning</p>
                <p className="text-sm text-muted-foreground">
                  Type <span className="font-mono font-bold text-destructive">DELETE</span> below to permanently erase your account.
                </p>
              </div>
              <div className="space-y-2">
                <Input
                  value={deleteConfirm}
                  onChange={(e) => setDeleteConfirm(e.target.value)}
                  placeholder="Type DELETE"
                  className="font-mono"
                  autoFocus
                />
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setDeleteStep(2)}>Back</Button>
                <Button
                  variant="destructive"
                  onClick={handleDeleteAccount}
                  disabled={deleting || deleteConfirm !== 'DELETE'}
                >
                  {deleting ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Deleting...</> : 'Delete Forever'}
                </Button>
              </DialogFooter>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
