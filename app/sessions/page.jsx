'use client';
import { useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, Video, Users, Plus, ChevronRight, Star, Check, X, ExternalLink, Zap } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';

const SESSIONS = [
  { id:'1', type:'upcoming', mentor:'Priya Sharma',   mentorInit:'PS', role:'Principal Eng @ Google',  title:'ML Career Roadmap',      date:'Mon, Apr 7',   time:'3:00 PM',  duration:60,  platform:'Google Meet', status:'confirmed', matchPct:97 },
  { id:'2', type:'upcoming', mentor:'Divya Krishnan', mentorInit:'DK', role:'Researcher @ DeepMind',    title:'Research Paper Review',  date:'Wed, Apr 9',   time:'11:00 AM', duration:45,  platform:'Zoom',        status:'confirmed', matchPct:94 },
  { id:'3', type:'past',     mentor:'Arjun Mehta',    mentorInit:'AM', role:'CTO @ DataFlow',            title:'Startup Strategy',       date:'Fri, Mar 28',  time:'4:00 PM',  duration:60,  platform:'Google Meet', status:'completed', rating:5 },
  { id:'4', type:'past',     mentor:'Vikram Nair',    mentorInit:'VN', role:'Design Director @ Figma',   title:'Portfolio Review',       date:'Mon, Mar 24',  time:'2:00 PM',  duration:30,  platform:'Zoom',        status:'completed', rating:5 },
];

const PLATFORM_COLOR = { 'Google Meet':'bg-sky-500/10 text-sky-400', 'Zoom':'bg-link-500/10 text-link-400' };

function cn(...c){ return c.filter(Boolean).join(' '); }
function Stars({ n=5 }) { return <div className="flex gap-0.5">{[...Array(n)].map((_,i)=><Star key={i} className="h-3 w-3 fill-amber-400 text-amber-400"/>)}</div>; }

export default function SessionsPage() {
  const { data:session, status } = useSession();
  const router = useRouter();
  const [tab, setTab] = useState('upcoming');
  useEffect(()=>{ if(status==='unauthenticated') router.push('/auth/login'); },[status,router]);
  if (status==='loading'||!session) return <div className="min-h-screen flex items-center justify-center" style={{background:'var(--color-bg)'}}><div className="h-8 w-8 rounded-full border-2 border-white/10 border-t-link-500 animate-spin"/></div>;

  const displayed = SESSIONS.filter(s=>s.type===tab);

  return (
    <div className="min-h-screen" style={{background:'var(--color-bg)'}}>
      <div className="fixed inset-0 bg-grid opacity-20 pointer-events-none"/>
      <Navbar/>
      <main className="relative z-10 pt-24 pb-20 px-4">
        <div className="mx-auto max-w-4xl">
          <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-black text-white mb-1">Mentorship Sessions</h1>
              <p className="text-white/40 text-sm">Manage your 1:1 mentorship journey</p>
            </div>
            <button className="btn btn-primary py-2.5 px-5 text-sm rounded-xl flex items-center gap-2">
              <Plus className="h-4 w-4"/>Book Session
            </button>
          </motion.div>

          {/* Stats row */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            {[
              { label:'Sessions Done',   value:'12',  color:'text-link-400' },
              { label:'Hours Mentored',  value:'9.5', color:'text-neon-400' },
              { label:'Avg Rating',      value:'5.0', color:'text-amber-400' },
            ].map(({label,value,color})=>(
              <motion.div key={label} initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="card text-center">
                <p className={`text-2xl font-black ${color}`}>{value}</p>
                <p className="text-xs text-white/35 mt-1">{label}</p>
              </motion.div>
            ))}
          </div>

          {/* Tabs */}
          <div className="flex gap-1 p-1 rounded-xl mb-6" style={{background:'rgba(255,255,255,0.04)',border:'1px solid rgba(255,255,255,0.06)'}}>
            {['upcoming','past'].map(t=>(
              <button key={t} onClick={()=>setTab(t)} className={cn('flex-1 py-2 rounded-lg text-sm font-medium transition-all capitalize', tab===t?'bg-link-500/20 text-link-300 border border-link-500/25':'text-white/40 hover:text-white')}>
                {t} ({SESSIONS.filter(s=>s.type===t).length})
              </button>
            ))}
          </div>

          {/* Session cards */}
          <AnimatePresence mode="wait">
            <motion.div key={tab} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} exit={{opacity:0}} className="space-y-4">
              {displayed.map(s=>(
                <motion.div key={s.id} layout className="card-hover p-5">
                  <div className="flex items-start gap-4">
                    <div className="relative flex-shrink-0">
                      <div className="avatar h-12 w-12 text-base">{s.mentorInit}</div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-bold text-white text-sm">{s.title}</h3>
                          <p className="text-xs text-white/45 mt-0.5">with <span className="text-link-400">{s.mentor}</span> · {s.role}</p>
                        </div>
                        {s.type==='upcoming' && (
                          <span className="badge badge-neon text-[10px]">Confirmed</span>
                        )}
                        {s.type==='past' && s.rating && (
                          <Stars n={s.rating}/>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-3 mt-3 text-xs text-white/40">
                        <span className="flex items-center gap-1"><Calendar className="h-3 w-3"/>{s.date}</span>
                        <span className="flex items-center gap-1"><Clock className="h-3 w-3"/>{s.time} · {s.duration}min</span>
                        <span className={cn('flex items-center gap-1 rounded-lg px-2 py-0.5 text-[10px]', PLATFORM_COLOR[s.platform]||'bg-white/6 text-white/40')}>
                          <Video className="h-3 w-3"/>{s.platform}
                        </span>
                      </div>
                      {s.type==='upcoming' && (
                        <div className="flex gap-2 mt-4">
                          <button className="btn btn-primary py-2 px-4 text-xs rounded-lg flex items-center gap-1.5">
                            <Video className="h-3.5 w-3.5"/>Join Session
                          </button>
                          <button className="btn btn-outline py-2 px-4 text-xs rounded-lg">Reschedule</button>
                          <button className="btn btn-ghost py-2 px-3 text-xs rounded-lg text-rose-400 hover:bg-rose-500/8">Cancel</button>
                        </div>
                      )}
                      {s.type==='past' && !s.rating && (
                        <button className="mt-3 flex items-center gap-1.5 text-xs text-amber-400 hover:text-amber-300 transition-colors">
                          <Star className="h-3.5 w-3.5"/>Leave a review
                        </button>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}

              {displayed.length===0 && (
                <div className="flex flex-col items-center justify-center py-24 text-center">
                  <div className="h-14 w-14 rounded-2xl bg-white/5 flex items-center justify-center mb-3">
                    <Calendar className="h-6 w-6 text-white/20"/>
                  </div>
                  <p className="text-white/50 font-medium mb-1">No {tab} sessions</p>
                  <p className="text-xs text-white/25 mb-5">Find a mentor and book your first session</p>
                  <button className="btn btn-primary px-6 py-2.5 text-sm rounded-xl flex items-center gap-2">
                    <Zap className="h-4 w-4"/>Find a Mentor
                  </button>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
