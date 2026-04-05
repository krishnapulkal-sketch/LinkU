'use client';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Bell, Users, MessageSquare, Star, Zap, CheckCheck, Trash2, Filter } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';

const ICON_MAP = {
  connection: Users,
  message: MessageSquare,
  mention: Bell,
  rating: Star,
  system: Zap,
};

const TYPE_COLORS = {
  connection: 'text-link-400',
  message: 'text-neon-400',
  mention: 'text-yellow-400',
  rating: 'text-orange-400',
  system: 'text-white/50',
};

export default function NotificationsPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all'); // 'all' | 'unread'

  useEffect(() => {
    if (status === 'unauthenticated') router.push('/auth/login');
  }, [status, router]);

  useEffect(() => {
    if (status === 'authenticated') fetchNotifications();
  }, [status, filter]);

  async function fetchNotifications() {
    setLoading(true);
    try {
      const res = await fetch(`/api/notifications${filter === 'unread' ? '?unread=true' : ''}`);
      const data = await res.json();
      setNotifications(data.notifications || []);
      setUnreadCount(data.unreadCount || 0);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  async function markAllRead() {
    await fetch('/api/notifications', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ markAllRead: true }),
    });
    fetchNotifications();
  }

  async function markRead(id) {
    await fetch('/api/notifications', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    });
    setNotifications(n => n.map(x => x.id === id ? { ...x, isRead: true } : x));
    setUnreadCount(c => Math.max(0, c - 1));
  }

  async function deleteNotification(id) {
    await fetch(`/api/notifications?id=${id}`, { method: 'DELETE' });
    setNotifications(n => n.filter(x => x.id !== id));
  }

  async function clearRead() {
    await fetch('/api/notifications', { method: 'DELETE' });
    fetchNotifications();
  }

  if (status === 'loading' || !session) return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--color-bg)' }}>
      <div className="h-8 w-8 rounded-full border-2 border-white/10 border-t-link-500 animate-spin" />
    </div>
  );

  return (
    <div className="min-h-screen" style={{ background: 'var(--color-bg)' }}>
      <div className="fixed inset-0 bg-grid opacity-20 pointer-events-none" />
      <Navbar />
      <main className="relative z-10 pt-16">
        <div className="mx-auto max-w-2xl px-4 py-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-black text-white flex items-center gap-2">
                <Bell className="h-6 w-6 text-link-400" /> Notifications
                {unreadCount > 0 && (
                  <span className="ml-1 px-2 py-0.5 rounded-full text-xs font-bold bg-link-500/20 text-link-400 border border-link-500/30">
                    {unreadCount}
                  </span>
                )}
              </h1>
              <p className="text-white/40 text-sm mt-1">Stay up to date with your network</p>
            </div>
            <div className="flex gap-2">
              {unreadCount > 0 && (
                <button onClick={markAllRead} className="btn btn-outline py-1.5 px-3 text-xs rounded-xl flex items-center gap-1.5">
                  <CheckCheck className="h-3.5 w-3.5" /> Mark all read
                </button>
              )}
              <button onClick={clearRead} className="btn btn-ghost py-1.5 px-3 text-xs rounded-xl flex items-center gap-1.5 text-white/40 hover:text-red-400">
                <Trash2 className="h-3.5 w-3.5" /> Clear read
              </button>
            </div>
          </div>

          {/* Filter tabs */}
          <div className="flex gap-1 mb-5 p-1 rounded-xl border border-white/8 bg-white/3 w-fit">
            {['all', 'unread'].map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all capitalize ${
                  filter === f
                    ? 'bg-link-500/20 text-link-400 border border-link-500/30'
                    : 'text-white/40 hover:text-white/70'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Notifications list */}
          <div className="space-y-2">
            {loading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="card p-4 animate-pulse">
                  <div className="flex gap-3">
                    <div className="h-10 w-10 rounded-xl bg-white/5" />
                    <div className="flex-1 space-y-2">
                      <div className="h-3 bg-white/5 rounded w-3/4" />
                      <div className="h-3 bg-white/5 rounded w-1/2" />
                    </div>
                  </div>
                </div>
              ))
            ) : notifications.length === 0 ? (
              <div className="card p-12 text-center">
                <Bell className="h-12 w-12 text-white/10 mx-auto mb-4" />
                <p className="text-white/40 font-semibold">No notifications</p>
                <p className="text-white/25 text-sm mt-1">
                  {filter === 'unread' ? 'You\'re all caught up!' : 'Notifications will appear here'}
                </p>
              </div>
            ) : (
              notifications.map((notif, i) => {
                const Icon = ICON_MAP[notif.type] || Bell;
                const color = TYPE_COLORS[notif.type] || 'text-white/40';
                return (
                  <motion.div
                    key={notif.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.04 }}
                    onClick={() => !notif.isRead && markRead(notif.id)}
                    className={`card p-4 cursor-pointer hover:border-white/15 transition-all group ${
                      !notif.isRead ? 'border-link-500/20 bg-link-500/4' : ''
                    }`}
                  >
                    <div className="flex gap-3 items-start">
                      <div className={`h-10 w-10 rounded-xl bg-white/5 border border-white/8 flex items-center justify-center flex-shrink-0 ${color}`}>
                        <Icon className="h-4.5 w-4.5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            {notif.title && (
                              <p className={`text-sm font-semibold ${notif.isRead ? 'text-white/60' : 'text-white'}`}>
                                {notif.title}
                              </p>
                            )}
                            {notif.body && (
                              <p className="text-xs text-white/40 mt-0.5 leading-relaxed">{notif.body}</p>
                            )}
                          </div>
                          <div className="flex items-center gap-1.5 flex-shrink-0">
                            {!notif.isRead && (
                              <span className="h-2 w-2 rounded-full bg-link-500 flex-shrink-0" />
                            )}
                            <button
                              onClick={e => { e.stopPropagation(); deleteNotification(notif.id); }}
                              className="opacity-0 group-hover:opacity-100 transition-opacity h-6 w-6 rounded-lg bg-white/5 flex items-center justify-center text-white/30 hover:text-red-400"
                            >
                              <Trash2 className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                        <p className="text-[10px] text-white/25 mt-1.5">
                          {new Date(notif.createdAt).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
