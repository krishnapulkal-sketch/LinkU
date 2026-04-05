'use client';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Users, MessageSquare, Calendar, TrendingUp, Bell, ArrowRight, Star, Zap, BookOpen, Globe, Award, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import { getInitials } from '@/lib/utils';
import { AreaChart, Area, Tooltip, ResponsiveContainer } from 'recharts';

const CHART = [
  {d:'Mon',views:12},{d:'Tue',views:19},{d:'Wed',views:15},{d:'Thu',views:28},{d:'Fri',views:35},{d:'Sat',views:24},{d:'Sun',views:41},
];

const STATS = [
  { label:'Connections',    value:'148',  delta:'+12 this week', icon:Users,        color:'from-link-600 to-link-800',   glow:'rgba(108,99,255,0.25)', trend:'up' },
  { label:'Messages',       value:'24',   delta:'5 unread',      icon:MessageSquare,color:'from-neon-600 to-neon-800',   glow:'rgba(0,245,160,0.2)',   trend:'up' },
  { label:'Sessions Booked',value:'7',    delta:'Next: Mon 3PM', icon:Calendar,     color:'from-amber-500 to-amber-700', glow:'rgba(255,181,71,0.2)',  trend:'neutral' },
  { label:'Profile Views',  value:'312',  delta:'+48 this week', icon:TrendingUp,   color:'from-rose-500 to-rose-700',   glow:'rgba(255,77,125,0.2)', trend:'up' },
];

const ACTIONS = [
  { label:'Find a Mentor',    href:'/directory?available=true', icon:Zap,          color:'text-link-400',  bg:'bg-link-500/10',  border:'border-link-500/15' },
  { label:'Browse Network',   href:'/directory',                icon:Globe,        color:'text-neon-400',  bg:'bg-neon-500/10',  border:'border-neon-500/15' },
  { label:'View Messages',    href:'/messages',                 icon:MessageSquare,color:'text-amber-400', bg:'bg-amber-500/10', border:'border-amber-500/15' },
  { label:'Book Session',     href:'/sessions',                 icon:Calendar,     color:'text-rose-400',  bg:'bg-rose-500/10',  border:'border-rose-500/15' },
  { label:'My Profile',       href:'/profile',                  icon:Star,         color:'text-sky-400',   bg:'bg-sky-500/10',   border:'border-sky-500/15' },
  { label:'Resources',        href:'/resources',                icon:BookOpen,     color:'text-white/50',  bg:'bg-white/6',      border:'border-white/8' },
];

const ACTIVITY = [
  { type:'connect', text:'Priya Sharma accepted your connection', time:'2h ago',  color:'text-link-400',  icon:Users },
  { type:'message', text:'New message from Arjun Mehta',          time:'5h ago',  color:'text-neon-400',  icon:MessageSquare },
  { type:'session', text:'Session with Divya Krishnan on Monday', time:'1d ago',  color:'text-amber-400', icon:Calendar },
  { type:'view',    text:'Your profile was viewed 18 times today', time:'2d ago', color:'text-rose-400',  icon:TrendingUp },
  { type:'award',   text:'You earned the "Rising Star" badge',     time:'3d ago', color:'text-sky-400',   icon:Award },
];

const SUGGESTED = [
  { name:'Priya Sharma',  role:'Principal Eng @ Google', match:97, init:'PS', online:true  },
  { name:'Divya Krishnan',role:'ML Researcher @ DeepMind',match:94, init:'DK', online:true  },
  { name:'Vikram Nair',   role:'Design Director @ Figma', match:91, init:'VN', online:false },
];

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  useEffect(()=>{ if (status==='unauthenticated') router.push('/auth/login?callbackUrl=/dashboard'); },[status,router]);
  if (status==='loading'||!session) return (
    <div className="min-h-screen flex items-center justify-center" style={{background:'var(--color-bg)'}}>
      <div className="h-8 w-8 rounded-full border-2 border-white/10 border-t-link-500 animate-spin"/>
    </div>
  );

  const first = session.user.name?.split(' ')[0] ?? 'there';
  const hour  = new Date().getHours();
  const greet = hour<12?'Good morning':hour<17?'Good afternoon':'Good evening';

  return (
    <div className="min-h-screen" style={{background:'var(--color-bg)'}}>
      <div className="fixed inset-0 bg-grid opacity-25 pointer-events-none"/>
      <div className="fixed top-0 right-1/4 w-96 h-96 rounded-full pointer-events-none" style={{background:'rgba(108,99,255,0.06)',filter:'blur(120px)'}}/>
      <Navbar/>

      <main className="relative z-10 pt-24 pb-20 px-4">
        <div className="mx-auto max-w-6xl space-y-6">

          {/* Header */}
          <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="flex items-start justify-between">
            <div>
              <p className="text-sm text-white/35 mb-1">{greet},</p>
              <h1 className="text-3xl sm:text-4xl font-black text-white">{first} <span className="wave inline-block animate-bounce">👋</span></h1>
              <p className="text-white/35 mt-1.5 text-sm">Here's what's happening in your network today.</p>
            </div>
            <Link href="/notifications" className="relative h-10 w-10 flex items-center justify-center rounded-xl glass border border-white/8 text-white/40 hover:text-white transition-colors flex-shrink-0">
              <Bell className="h-4 w-4"/>
              <span className="notif-badge">3</span>
            </Link>
          </motion.div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {STATS.map(({label,value,delta,icon:Icon,color,glow,trend},i)=>(
              <motion.div key={label} initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:i*0.07}}
                className="card-hover group relative overflow-hidden">
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" style={{background:`radial-gradient(circle at 80% 20%,${glow},transparent 70%)`}}/>
                <div className={`h-9 w-9 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mb-3`}>
                  <Icon className="h-4.5 w-4.5 text-white" style={{width:'1.125rem',height:'1.125rem'}}/>
                </div>
                <p className="text-2xl font-black text-white">{value}</p>
                <p className="text-xs text-white/35 mt-1">{label}</p>
                <p className="text-xs text-neon-400 mt-0.5">{delta}</p>
              </motion.div>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-5">
            {/* Profile views chart */}
            <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.3}} className="lg:col-span-2 card p-5">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-white text-sm">Profile Views</h3>
                  <p className="text-xs text-white/35 mt-0.5">This week · <span className="text-neon-400">+48%</span></p>
                </div>
                <TrendingUp className="h-4 w-4 text-neon-400"/>
              </div>
              <ResponsiveContainer width="100%" height={120}>
                <AreaChart data={CHART} margin={{top:0,right:0,left:0,bottom:0}}>
                  <defs>
                    <linearGradient id="gv" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%"  stopColor="#6C63FF" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#6C63FF" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <Tooltip contentStyle={{background:'rgba(14,14,28,0.95)',border:'1px solid rgba(108,99,255,0.2)',borderRadius:'10px',fontSize:'12px',color:'#fff'}} />
                  <Area type="monotone" dataKey="views" stroke="#6C63FF" strokeWidth={2} fill="url(#gv)" dot={false} activeDot={{r:4,fill:'#6C63FF'}}/>
                </AreaChart>
              </ResponsiveContainer>
            </motion.div>

            {/* Profile completion */}
            <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.35}} className="card p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-white text-sm">Profile Strength</h3>
                <span className="badge badge-amber text-[10px]">72%</span>
              </div>
              <div className="relative h-28 w-28 mx-auto mb-4">
                <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                  <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="8"/>
                  <circle cx="50" cy="50" r="40" fill="none" stroke="url(#pg)" strokeWidth="8" strokeLinecap="round" strokeDasharray={`${2*Math.PI*40*0.72} ${2*Math.PI*40*(1-0.72)}`}/>
                  <defs><linearGradient id="pg" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#6C63FF"/><stop offset="100%" stopColor="#00F5A0"/></linearGradient></defs>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-2xl font-black text-white">72%</span>
                </div>
              </div>
              {[{l:'Add a photo',done:false},{l:'Write a bio',done:false},{l:'Add skills',done:true},{l:'Link LinkedIn',done:false}].map(({l,done})=>(
                <div key={l} className="flex items-center gap-2 mb-2">
                  <div className={`h-4 w-4 rounded-full flex items-center justify-center flex-shrink-0 ${done?'bg-neon-500/20':'bg-white/6'}`}>
                    {done && <span className="text-neon-400 text-[10px]">✓</span>}
                  </div>
                  <span className={`text-xs ${done?'text-white/30 line-through':'text-white/60'}`}>{l}</span>
                </div>
              ))}
              <Link href="/profile" className="btn btn-outline w-full py-2 text-xs rounded-lg mt-3 flex items-center justify-center gap-1">
                Complete Profile <ArrowRight className="h-3 w-3"/>
              </Link>
            </motion.div>
          </div>

          {/* Quick actions */}
          <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.4}}>
            <h2 className="text-sm font-semibold text-white/50 mb-3 uppercase tracking-wider text-xs">Quick Actions</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {ACTIONS.map(({label,href,icon:Icon,color,bg,border})=>(
                <Link key={href} href={href} className={`flex flex-col items-center gap-2 rounded-2xl p-4 border ${border} ${bg} hover:scale-105 transition-all duration-200 group`}>
                  <div className={`h-9 w-9 rounded-xl ${bg} flex items-center justify-center ${color}`}>
                    <Icon className="h-4 w-4"/>
                  </div>
                  <span className="text-xs font-medium text-white/60 group-hover:text-white transition-colors text-center leading-tight">{label}</span>
                </Link>
              ))}
            </div>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-5">
            {/* Activity feed */}
            <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.45}} className="card p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-white text-sm">Recent Activity</h3>
                <Link href="/activity" className="text-xs text-link-400 hover:text-link-300">View all</Link>
              </div>
              <div className="space-y-3">
                {ACTIVITY.map(({text,time,color,icon:Icon},i)=>(
                  <div key={i} className="flex items-start gap-3">
                    <div className={`h-7 w-7 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0 mt-0.5 ${color}`}>
                      <Icon className="h-3.5 w-3.5"/>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-white/70 leading-snug">{text}</p>
                      <p className="text-xs text-white/25 mt-0.5">{time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Suggested mentors */}
            <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.5}} className="card p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-white text-sm">Suggested Mentors</h3>
                <Link href="/directory?available=true" className="text-xs text-link-400 hover:text-link-300">See all</Link>
              </div>
              <div className="space-y-3">
                {SUGGESTED.map(({name,role,match,init,online})=>(
                  <div key={name} className="flex items-center gap-3 p-3 rounded-xl border border-white/6 hover:border-link-500/25 hover:bg-white/3 transition-all cursor-pointer group">
                    <div className="relative flex-shrink-0">
                      <div className="avatar h-10 w-10 text-sm">{init}</div>
                      <span className={`online-dot h-3 w-3 ${online?'bg-neon-500':'bg-white/20'}`}/>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-white truncate">{name}</p>
                      <p className="text-xs text-white/40 truncate">{role}</p>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className="badge badge-neon text-[10px]">{match}%</span>
                      <ChevronRight className="h-3.5 w-3.5 text-white/20 group-hover:text-white/60 transition-colors"/>
                    </div>
                  </div>
                ))}
              </div>
              <Link href="/directory?available=true" className="btn btn-primary w-full py-2.5 text-sm rounded-xl mt-4 flex items-center justify-center gap-2">
                <Zap className="h-4 w-4"/>Find Your Perfect Mentor
              </Link>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
}
