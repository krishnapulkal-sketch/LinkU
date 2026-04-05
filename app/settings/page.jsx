'use client';
import { useSession, signOut } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Settings, User, Lock, Bell, Shield, LogOut, ChevronRight,
  Eye, EyeOff, Save, Check, Trash2, Globe, Moon
} from 'lucide-react';
import Navbar from '@/components/layout/Navbar';

const SECTIONS = [
  { id: 'profile',  label: 'Profile Settings',       icon: User,    color: 'text-link-400'   },
  { id: 'password', label: 'Password & Security',     icon: Lock,    color: 'text-neon-400'   },
  { id: 'notifs',   label: 'Notification Preferences',icon: Bell,    color: 'text-yellow-400' },
  { id: 'privacy',  label: 'Privacy',                 icon: Shield,  color: 'text-orange-400' },
];

export default function SettingsPage() {
  const { data: session, status, update } = useSession();
  const router = useRouter();
  const [active, setActive] = useState('profile');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  // Profile fields
  const [name, setName] = useState('');
  const [headline, setHeadline] = useState('');
  const [location, setLocation] = useState('');

  // Password fields
  const [currentPw, setCurrentPw] = useState('');
  const [newPw, setNewPw]         = useState('');
  const [confirmPw, setConfirmPw] = useState('');
  const [showPw, setShowPw]       = useState(false);
  const [pwError, setPwError]     = useState('');

  // Notification prefs (stored in localStorage for now)
  const [notifPrefs, setNotifPrefs] = useState({
    connections: true, messages: true, mentions: true, updates: false,
  });

  // Privacy prefs
  const [privacyPrefs, setPrivacyPrefs] = useState({
    showEmail: false, showOnline: true, showConnections: true,
  });

  useEffect(() => {
    if (status === 'unauthenticated') router.push('/auth/login');
    if (session) {
      setName(session.user.name || '');
    }
  }, [status, session, router]);

  useEffect(() => {
    // Load profile details
    if (status === 'authenticated') {
      fetch('/api/profile').then(r => r.json()).then(d => {
        if (d.user) {
          setName(d.user.name || '');
          setHeadline(d.user.headline || '');
          setLocation(d.user.location || '');
        }
      });
      const saved = localStorage.getItem('linku_notif_prefs');
      if (saved) setNotifPrefs(JSON.parse(saved));
      const savedPrivacy = localStorage.getItem('linku_privacy_prefs');
      if (savedPrivacy) setPrivacyPrefs(JSON.parse(savedPrivacy));
    }
  }, [status]);

  async function saveProfile() {
    setSaving(true);
    try {
      await fetch('/api/profile', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, headline, location }),
      });
      await update({ name });
      showSaved();
    } finally {
      setSaving(false);
    }
  }

  async function changePassword() {
    setPwError('');
    if (newPw !== confirmPw) { setPwError('Passwords do not match'); return; }
    if (newPw.length < 8)    { setPwError('Password must be at least 8 characters'); return; }
    setSaving(true);
    try {
      const res = await fetch('/api/auth/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ currentPassword: currentPw, newPassword: newPw }),
      });
      const data = await res.json();
      if (!res.ok) { setPwError(data.error || 'Failed to change password'); return; }
      setCurrentPw(''); setNewPw(''); setConfirmPw('');
      showSaved();
    } finally {
      setSaving(false);
    }
  }

  function saveNotifs() {
    localStorage.setItem('linku_notif_prefs', JSON.stringify(notifPrefs));
    showSaved();
  }

  function savePrivacy() {
    localStorage.setItem('linku_privacy_prefs', JSON.stringify(privacyPrefs));
    showSaved();
  }

  function showSaved() {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  if (status === 'loading' || !session) return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--color-bg)' }}>
      <div className="h-8 w-8 rounded-full border-2 border-white/10 border-t-link-500 animate-spin" />
    </div>
  );

  const Toggle = ({ checked, onChange }) => (
    <button
      onClick={() => onChange(!checked)}
      className={`h-5 w-9 rounded-full flex items-center px-0.5 transition-all ${checked ? 'bg-neon-500/30 border border-neon-500/40' : 'bg-white/8 border border-white/10'}`}
    >
      <div className={`h-4 w-4 rounded-full transition-all ${checked ? 'translate-x-4 bg-neon-400' : 'translate-x-0 bg-white/30'}`} />
    </button>
  );

  return (
    <div className="min-h-screen" style={{ background: 'var(--color-bg)' }}>
      <div className="fixed inset-0 bg-grid opacity-20 pointer-events-none" />
      <Navbar />
      <main className="relative z-10 pt-16">
        <div className="mx-auto max-w-4xl px-4 py-8">
          <div className="mb-6">
            <h1 className="text-2xl font-black text-white flex items-center gap-2">
              <Settings className="h-6 w-6 text-link-400" /> Settings
            </h1>
            <p className="text-white/40 text-sm mt-1">Manage your account preferences</p>
          </div>

          <div className="grid lg:grid-cols-4 gap-5">
            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-1">
              {SECTIONS.map(s => (
                <button
                  key={s.id}
                  onClick={() => setActive(s.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all ${
                    active === s.id
                      ? 'bg-link-500/15 border border-link-500/25 text-white'
                      : 'text-white/50 hover:text-white hover:bg-white/4'
                  }`}
                >
                  <s.icon className={`h-4 w-4 flex-shrink-0 ${active === s.id ? s.color : ''}`} />
                  <span className="text-sm font-medium">{s.label}</span>
                </button>
              ))}
              <div className="pt-2 border-t border-white/8 mt-2">
                <button
                  onClick={() => signOut({ callbackUrl: '/auth/login' })}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left text-white/40 hover:text-red-400 transition-all"
                >
                  <LogOut className="h-4 w-4" />
                  <span className="text-sm font-medium">Sign Out</span>
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="lg:col-span-3">
              <motion.div key={active} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.2 }}>

                {/* Profile Settings */}
                {active === 'profile' && (
                  <div className="card p-6 space-y-5">
                    <h2 className="text-lg font-bold text-white">Profile Settings</h2>
                    <div>
                      <label className="block text-xs font-medium text-white/50 mb-1.5">Display Name</label>
                      <input value={name} onChange={e => setName(e.target.value)} className="input w-full" placeholder="Your full name" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-white/50 mb-1.5">Headline</label>
                      <input value={headline} onChange={e => setHeadline(e.target.value)} className="input w-full" placeholder="e.g. Software Engineer at Google" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-white/50 mb-1.5">Location</label>
                      <input value={location} onChange={e => setLocation(e.target.value)} className="input w-full" placeholder="e.g. Hyderabad, India" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-white/50 mb-1.5">Email</label>
                      <input value={session.user.email || ''} disabled className="input w-full opacity-50 cursor-not-allowed" />
                      <p className="text-xs text-white/25 mt-1">Email cannot be changed</p>
                    </div>
                    <button onClick={saveProfile} disabled={saving} className="btn btn-primary py-2 px-5 rounded-xl flex items-center gap-2">
                      {saved ? <><Check className="h-4 w-4" />Saved!</> : saving ? 'Saving…' : <><Save className="h-4 w-4" />Save Changes</>}
                    </button>
                  </div>
                )}

                {/* Password */}
                {active === 'password' && (
                  <div className="card p-6 space-y-5">
                    <h2 className="text-lg font-bold text-white">Password & Security</h2>
                    {pwError && <p className="text-xs text-red-400 bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-2">{pwError}</p>}
                    <div>
                      <label className="block text-xs font-medium text-white/50 mb-1.5">Current Password</label>
                      <div className="relative">
                        <input type={showPw ? 'text' : 'password'} value={currentPw} onChange={e => setCurrentPw(e.target.value)} className="input w-full pr-10" placeholder="Enter current password" />
                        <button onClick={() => setShowPw(s => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60">
                          {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-white/50 mb-1.5">New Password</label>
                      <input type={showPw ? 'text' : 'password'} value={newPw} onChange={e => setNewPw(e.target.value)} className="input w-full" placeholder="Min 8 characters" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-white/50 mb-1.5">Confirm New Password</label>
                      <input type={showPw ? 'text' : 'password'} value={confirmPw} onChange={e => setConfirmPw(e.target.value)} className="input w-full" placeholder="Repeat new password" />
                    </div>
                    <button onClick={changePassword} disabled={saving || !currentPw || !newPw} className="btn btn-primary py-2 px-5 rounded-xl flex items-center gap-2">
                      {saved ? <><Check className="h-4 w-4" />Updated!</> : saving ? 'Updating…' : <><Lock className="h-4 w-4" />Update Password</>}
                    </button>
                  </div>
                )}

                {/* Notifications */}
                {active === 'notifs' && (
                  <div className="card p-6 space-y-5">
                    <h2 className="text-lg font-bold text-white">Notification Preferences</h2>
                    <div className="space-y-4">
                      {[
                        { key: 'connections', label: 'Connection Requests', desc: 'When someone sends you a connection request' },
                        { key: 'messages',    label: 'New Messages',        desc: 'When you receive a direct message' },
                        { key: 'mentions',    label: 'Mentions',            desc: 'When someone mentions you in a post' },
                        { key: 'updates',     label: 'Platform Updates',    desc: 'Product updates and announcements' },
                      ].map(({ key, label, desc }) => (
                        <div key={key} className="flex items-center justify-between">
                          <div>
                            <p className="text-sm text-white font-medium">{label}</p>
                            <p className="text-xs text-white/35 mt-0.5">{desc}</p>
                          </div>
                          <Toggle checked={notifPrefs[key]} onChange={v => setNotifPrefs(p => ({ ...p, [key]: v }))} />
                        </div>
                      ))}
                    </div>
                    <button onClick={saveNotifs} className="btn btn-primary py-2 px-5 rounded-xl flex items-center gap-2">
                      {saved ? <><Check className="h-4 w-4" />Saved!</> : <><Save className="h-4 w-4" />Save Preferences</>}
                    </button>
                  </div>
                )}

                {/* Privacy */}
                {active === 'privacy' && (
                  <div className="card p-6 space-y-5">
                    <h2 className="text-lg font-bold text-white">Privacy Settings</h2>
                    <div className="space-y-4">
                      {[
                        { key: 'showEmail',       label: 'Show Email on Profile',       desc: 'Allow others to see your email address' },
                        { key: 'showOnline',      label: 'Show Online Status',           desc: 'Let others see when you\'re active' },
                        { key: 'showConnections', label: 'Show Connections Count',       desc: 'Display your network size publicly' },
                      ].map(({ key, label, desc }) => (
                        <div key={key} className="flex items-center justify-between">
                          <div>
                            <p className="text-sm text-white font-medium">{label}</p>
                            <p className="text-xs text-white/35 mt-0.5">{desc}</p>
                          </div>
                          <Toggle checked={privacyPrefs[key]} onChange={v => setPrivacyPrefs(p => ({ ...p, [key]: v }))} />
                        </div>
                      ))}
                    </div>
                    <button onClick={savePrivacy} className="btn btn-primary py-2 px-5 rounded-xl flex items-center gap-2">
                      {saved ? <><Check className="h-4 w-4" />Saved!</> : <><Save className="h-4 w-4" />Save Preferences</>}
                    </button>

                    <div className="border-t border-white/8 pt-4">
                      <h3 className="text-sm font-semibold text-red-400 mb-3">Danger Zone</h3>
                      <button className="btn py-2 px-4 rounded-xl text-sm flex items-center gap-2 border border-red-500/20 text-red-400/60 hover:text-red-400 hover:border-red-500/40 transition-all">
                        <Trash2 className="h-4 w-4" /> Delete Account
                      </button>
                      <p className="text-xs text-white/25 mt-2">This action is irreversible. All your data will be permanently deleted.</p>
                    </div>
                  </div>
                )}

              </motion.div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
