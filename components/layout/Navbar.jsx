'use client';
import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSession, signOut } from 'next-auth/react';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, Users, MessageSquare, Calendar, Bell, Search, Settings, LogOut, User, ChevronDown, Menu, X, TrendingUp, Star } from 'lucide-react';
import { cn, getInitials, getOnlineColor } from '@/lib/utils';

const NAV = [
  { href: '/dashboard', label: 'Home',     icon: Home },
  { href: '/directory', label: 'Network',  icon: Users },
  { href: '/messages',  label: 'Messages', icon: MessageSquare, badge: 3 },
  { href: '/sessions',  label: 'Sessions', icon: Calendar },
];

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5 flex-shrink-0">
      <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-link-500 to-neon-400 shadow-link-sm flex items-center justify-center">
        <span className="text-white font-black text-lg leading-none">L</span>
      </div>
      <span className="font-bold text-xl tracking-tight text-white hidden sm:block">
        Link<span className="gradient-text">U</span>
      </span>
    </Link>
  );
}

export default function Navbar() {
  const { data: session } = useSession();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pRef = useRef(null);
  const nRef = useRef(null);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => {
    const fn = (e) => {
      if (pRef.current && !pRef.current.contains(e.target)) setProfileOpen(false);
      if (nRef.current && !nRef.current.contains(e.target)) setNotifOpen(false);
    };
    document.addEventListener('mousedown', fn);
    return () => document.removeEventListener('mousedown', fn);
  }, []);

  useEffect(() => {
    const fn = (e) => { if (e.key === 'Escape') { setSearchOpen(false); setMobileOpen(false); } };
    window.addEventListener('keydown', fn);
    return () => window.removeEventListener('keydown', fn);
  }, []);

  const NOTIFS = [
    { id:1, text:'Priya Sharma accepted your connection', time:'2m',  icon:Users,         color:'text-link-400' },
    { id:2, text:'New message from Arjun Mehta',          time:'15m', icon:MessageSquare, color:'text-neon-400' },
    { id:3, text:'Session confirmed — Monday 3PM',        time:'1h',  icon:Calendar,      color:'text-amber-400' },
  ];

  return (
    <>
      <nav className={cn('fixed top-0 inset-x-0 z-50 transition-all duration-300', scrolled ? 'glass border-b border-white/6 shadow-elevated' : 'bg-transparent')}>
        <div className="mx-auto max-w-7xl px-4 flex h-16 items-center justify-between gap-4">
          <Logo />

          {session && (
            <div className="hidden md:flex items-center gap-0.5">
              {NAV.map(({ href, label, icon: Icon, badge }) => {
                const active = pathname === href || (href !== '/dashboard' && pathname.startsWith(href));
                return (
                  <Link key={href} href={href} className={cn(
                    'flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium transition-all relative',
                    active ? 'bg-link-500/15 text-link-300 border border-link-500/20' : 'text-white/50 hover:text-white hover:bg-white/5'
                  )}>
                    <Icon className="h-4 w-4" />
                    {label}
                    {badge && <span className="h-4 w-4 rounded-full bg-rose-500 text-[9px] font-bold text-white flex items-center justify-center">{badge}</span>}
                  </Link>
                );
              })}
            </div>
          )}

          <div className="flex items-center gap-1.5">
            <button onClick={() => setSearchOpen(true)} className="h-8 w-8 rounded-lg text-white/40 hover:text-white hover:bg-white/6 transition-all flex items-center justify-center">
              <Search className="h-4 w-4" />
            </button>

            {session ? (
              <>
                <div ref={nRef} className="relative">
                  <button onClick={() => { setNotifOpen(o=>!o); setProfileOpen(false); }} className="relative h-8 w-8 rounded-lg text-white/40 hover:text-white hover:bg-white/6 transition-all flex items-center justify-center">
                    <Bell className="h-4 w-4" />
                    <span className="notif-badge">3</span>
                  </button>
                  <AnimatePresence>
                    {notifOpen && (
                      <motion.div initial={{opacity:0,y:8,scale:0.96}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:8,scale:0.96}} transition={{duration:0.15}}
                        className="absolute right-0 top-10 w-80 glass rounded-2xl border border-white/8 shadow-elevated overflow-hidden z-50">
                        <div className="flex items-center justify-between px-4 py-3 border-b border-white/6">
                          <span className="text-sm font-semibold">Notifications</span>
                          <button className="text-xs text-link-400 hover:text-link-300">Mark all read</button>
                        </div>
                        {NOTIFS.map(n => (
                          <div key={n.id} className="flex items-start gap-3 px-4 py-3.5 hover:bg-white/3 cursor-pointer border-b border-white/4 last:border-0">
                            <div className={cn('h-8 w-8 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0 mt-0.5', n.color)}>
                              <n.icon className="h-4 w-4" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm text-white/80 leading-snug">{n.text}</p>
                              <p className="text-xs text-white/30 mt-0.5">{n.time} ago</p>
                            </div>
                            <div className="h-2 w-2 rounded-full bg-link-500 mt-1.5 flex-shrink-0" />
                          </div>
                        ))}
                        <div className="px-4 py-2.5 border-t border-white/6">
                          <Link href="/notifications" onClick={()=>setNotifOpen(false)} className="text-xs text-link-400 hover:text-link-300 font-medium">View all →</Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div ref={pRef} className="relative">
                  <button onClick={() => { setProfileOpen(o=>!o); setNotifOpen(false); }} className="flex items-center gap-1.5 rounded-xl px-2 py-1.5 hover:bg-white/5 transition-all">
                    <div className="relative">
                      <div className="avatar h-7 w-7 text-xs">
                        {session.user.image
                          ? <img src={session.user.image} alt="" className="h-7 w-7 rounded-xl object-cover" />
                          : getInitials(session.user.name)
                        }
                      </div>
                      <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-neon-500 border-2" style={{borderColor:'var(--color-bg)'}} />
                    </div>
                    <ChevronDown className={cn('h-3.5 w-3.5 text-white/40 transition-transform hidden sm:block', profileOpen && 'rotate-180')} />
                  </button>
                  <AnimatePresence>
                    {profileOpen && (
                      <motion.div initial={{opacity:0,y:8,scale:0.96}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:8,scale:0.96}} transition={{duration:0.15}}
                        className="absolute right-0 top-10 w-56 glass rounded-2xl border border-white/8 shadow-elevated overflow-hidden z-50">
                        <div className="px-4 py-3 border-b border-white/6">
                          <p className="text-sm font-semibold truncate">{session.user.name}</p>
                          <p className="text-xs text-white/40 truncate">{session.user.email}</p>
                          <span className="mt-1.5 inline-flex badge badge-link text-[10px] capitalize">{session.user.role}</span>
                        </div>
                        <div className="py-1.5">
                          {[
                            {href:'/profile',   label:'My Profile',  icon:User},
                            {href:'/dashboard', label:'Dashboard',   icon:TrendingUp},
                            {href:'/sessions',  label:'Sessions',    icon:Calendar},
                            {href:'/settings',  label:'Settings',    icon:Settings},
                          ].map(({href,label,icon:Icon}) => (
                            <Link key={href} href={href} onClick={()=>setProfileOpen(false)}
                              className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-white/60 hover:text-white hover:bg-white/5 transition-colors">
                              <Icon className="h-4 w-4" />{label}
                            </Link>
                          ))}
                        </div>
                        <div className="border-t border-white/6 py-1.5">
                          <button onClick={()=>{ signOut({callbackUrl:'/'}); setProfileOpen(false); }}
                            className="flex w-full items-center gap-2.5 px-4 py-2.5 text-sm text-rose-400 hover:bg-rose-500/8 transition-colors">
                            <LogOut className="h-4 w-4" />Sign Out
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <button onClick={()=>setMobileOpen(o=>!o)} className="md:hidden h-8 w-8 rounded-lg text-white/50 hover:text-white hover:bg-white/6 flex items-center justify-center">
                  {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
                </button>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <Link href="/auth/login" className="btn-ghost px-3 py-1.5 text-sm">Sign In</Link>
                <Link href="/auth/register" className="btn-primary px-4 py-1.5 text-sm">Join Free</Link>
              </div>
            )}
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && session && (
            <motion.div initial={{opacity:0,height:0}} animate={{opacity:1,height:'auto'}} exit={{opacity:0,height:0}}
              className="md:hidden border-t border-white/6 overflow-hidden glass">
              <div className="px-4 py-3 flex flex-col gap-1">
                {NAV.map(({href,label,icon:Icon,badge}) => (
                  <Link key={href} href={href} onClick={()=>setMobileOpen(false)}
                    className={cn('flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all',
                      pathname===href ? 'bg-link-500/15 text-link-300' : 'text-white/50 hover:text-white hover:bg-white/5')}>
                    <Icon className="h-4 w-4" />{label}
                    {badge && <span className="h-4 w-4 rounded-full bg-rose-500 text-[9px] font-bold text-white flex items-center justify-center ml-auto">{badge}</span>}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <AnimatePresence>
        {searchOpen && (
          <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}
            onClick={()=>setSearchOpen(false)}
            className="fixed inset-0 z-[100] flex items-start justify-center pt-24 px-4"
            style={{background:'rgba(7,7,15,0.85)',backdropFilter:'blur(10px)'}}>
            <motion.div initial={{opacity:0,y:-20,scale:0.96}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:-20,scale:0.96}}
              onClick={e=>e.stopPropagation()}
              className="w-full max-w-lg glass rounded-2xl border border-white/10 shadow-elevated overflow-hidden">
              <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/6">
                <Search className="h-4 w-4 text-white/30 flex-shrink-0" />
                <input autoFocus placeholder="Search alumni, skills, companies..." className="flex-1 bg-transparent text-sm text-white placeholder:text-white/30 outline-none" />
                <kbd className="text-[10px] text-white/20 border border-white/10 rounded px-1.5 py-0.5">ESC</kbd>
              </div>
              <div className="p-4">
                <p className="section-label">Quick links</p>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    {label:'Find Mentors',   href:'/directory?available=true', icon:Star},
                    {label:'Browse Network', href:'/directory',                icon:Users},
                    {label:'My Messages',    href:'/messages',                 icon:MessageSquare},
                    {label:'Book Session',   href:'/sessions',                 icon:Calendar},
                  ].map(({label,href,icon:Icon})=>(
                    <Link key={href} href={href} onClick={()=>setSearchOpen(false)}
                      className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-white/4 hover:bg-white/7 text-sm text-white/70 hover:text-white transition-all">
                      <Icon className="h-3.5 w-3.5 text-link-400" />{label}
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
