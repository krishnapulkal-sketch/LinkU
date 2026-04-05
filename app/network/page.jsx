'use client';
import { useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, UserPlus, UserCheck, Clock, Search, ChevronRight, MapPin, Briefcase, X, Check } from 'lucide-react';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';

const CONNECTIONS = [
  { id:'1', name:'Priya Sharma',   init:'PS', role:'Principal Eng @ Google',    mutual:12, online:true,  since:'Mar 2025', location:'San Francisco' },
  { id:'2', name:'Arjun Mehta',    init:'AM', role:'CTO @ DataFlow',             mutual:8,  online:false, since:'Jan 2025', location:'Bangalore'    },
  { id:'3', name:'Divya Krishnan', init:'DK', role:'ML Researcher @ DeepMind',   mutual:5,  online:true,  since:'Feb 2025', location:'London'       },
  { id:'4', name:'Vikram Nair',    init:'VN', role:'Design Director @ Figma',    mutual:3,  online:true,  since:'Dec 2024', location:'San Francisco' },
  { id:'5', name:'Kiran Bose',     init:'KB', role:'VP Engineering @ Stripe',    mutual:9,  online:false, since:'Nov 2024', location:'Dublin'        },
  { id:'6', name:'Neha Patel',     init:'NP', role:'Partner @ McKinsey',         mutual:7,  online:false, since:'Oct 2024', location:'New York'      },
];

const PENDING_IN = [
  { id:'p1', name:'Rahul Gupta',       init:'RG', role:'PM @ Meta',           mutual:4, time:'2d ago' },
  { id:'p2', name:'Meera Subramaniam', init:'MS', role:'Researcher @ Stanford',mutual:2, time:'5d ago' },
];

const PENDING_OUT = [
  { id:'o1', name:'Ananya Iyer', init:'AI', role:'SWE Intern @ Amazon', mutual:1, time:'1d ago' },
];

const SUGGESTIONS = [
  { id:'s1', name:'Riya Desai',    init:'RD', role:'PM @ Notion',     mutual:15, reason:'Works in Tech · 3 mutual connections' },
  { id:'s2', name:'Siddharth Kumar',init:'SK',role:'Eng @ Netflix',   mutual:6,  reason:'CS Alumni · Same graduation year'    },
  { id:'s3', name:'Pooja Menon',   init:'PM', role:'Data Scientist @ Uber', mutual:4, reason:'Skills match: Python, ML'        },
];

function cn(...c){ return c.filter(Boolean).join(' '); }

export default function NetworkPage() {
  const { data:session, status } = useSession();
  const router = useRouter();
  const [tab, setTab]   = useState('connections');
  const [q, setQ]       = useState('');
  const [pending, setPending] = useState({ in: PENDING_IN, out: PENDING_OUT });

  useEffect(()=>{ if(status==='unauthenticated') router.push('/auth/login'); },[status,router]);
  if (status==='loading'||!session) return <div className="min-h-screen flex items-center justify-center" style={{background:'var(--color-bg)'}}><div className="h-8 w-8 rounded-full border-2 border-white/10 border-t-link-500 animate-spin"/></div>;

  const filtered = CONNECTIONS.filter(c => c.name.toLowerCase().includes(q.toLowerCase()) || c.role.toLowerCase().includes(q.toLowerCase()));

  const accept = (id) => setPending(p=>({...p, in: p.in.filter(r=>r.id!==id)}));
  const decline= (id) => setPending(p=>({...p, in: p.in.filter(r=>r.id!==id)}));

  return (
    <div className="min-h-screen" style={{background:'var(--color-bg)'}}>
      <div className="fixed inset-0 bg-grid opacity-20 pointer-events-none"/>
      <Navbar/>
      <main className="relative z-10 pt-24 pb-20 px-4">
        <div className="mx-auto max-w-5xl">
          <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="mb-8">
            <h1 className="text-3xl font-black text-white mb-1">My Network</h1>
            <p className="text-white/40 text-sm">Manage your professional connections</p>
          </motion.div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            {[
              { label:'Connections', value:CONNECTIONS.length, color:'text-link-400', icon:Users },
              { label:'Pending',     value:pending.in.length+pending.out.length, color:'text-amber-400', icon:Clock },
              { label:'Suggestions', value:SUGGESTIONS.length, color:'text-neon-400', icon:UserPlus },
            ].map(({label,value,color,icon:Icon})=>(
              <motion.div key={label} initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="card text-center">
                <Icon className={`h-5 w-5 ${color} mx-auto mb-1`}/>
                <p className={`text-2xl font-black ${color}`}>{value}</p>
                <p className="text-xs text-white/35 mt-0.5">{label}</p>
              </motion.div>
            ))}
          </div>

          {/* Tabs */}
          <div className="flex gap-1 p-1 rounded-xl mb-6" style={{background:'rgba(255,255,255,0.04)',border:'1px solid rgba(255,255,255,0.06)'}}>
            {[
              {v:'connections',l:`Connections (${CONNECTIONS.length})`},
              {v:'pending',    l:`Pending (${pending.in.length+pending.out.length})`},
              {v:'suggestions',l:'Suggestions'},
            ].map(({v,l})=>(
              <button key={v} onClick={()=>setTab(v)} className={cn('flex-1 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all', tab===v?'bg-link-500/20 text-link-300 border border-link-500/25':'text-white/40 hover:text-white')}>
                {l}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {/* Connections tab */}
            {tab==='connections' && (
              <motion.div key="connections" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} exit={{opacity:0}}>
                <div className="relative mb-5">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-white/25 pointer-events-none"/>
                  <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search connections..." className="input pl-10"/>
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  {filtered.map(c=>(
                    <motion.div key={c.id} layout className="card-hover flex items-center gap-3 p-4">
                      <div className="relative flex-shrink-0">
                        <div className="avatar h-11 w-11 text-sm">{c.init}</div>
                        <span className={`online-dot h-3 w-3 ${c.online?'bg-neon-500':'bg-white/20'}`}/>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-white text-sm truncate">{c.name}</p>
                        <p className="text-xs text-white/40 truncate">{c.role}</p>
                        <p className="text-xs text-white/25 mt-0.5">{c.mutual} mutual · Connected {c.since}</p>
                      </div>
                      <div className="flex gap-1.5 flex-shrink-0">
                        <Link href="/messages" className="h-8 w-8 rounded-lg bg-link-500/10 border border-link-500/20 flex items-center justify-center text-link-400 hover:bg-link-500/20 transition-all">
                          <ChevronRight className="h-4 w-4"/>
                        </Link>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Pending tab */}
            {tab==='pending' && (
              <motion.div key="pending" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} exit={{opacity:0}} className="space-y-5">
                {pending.in.length>0 && (
                  <div>
                    <p className="section-label mb-3">Incoming Requests ({pending.in.length})</p>
                    <div className="space-y-3">
                      {pending.in.map(r=>(
                        <div key={r.id} className="card-hover flex items-center gap-3 p-4">
                          <div className="avatar h-11 w-11 text-sm flex-shrink-0">{r.init}</div>
                          <div className="flex-1 min-w-0">
                            <p className="font-semibold text-white text-sm">{r.name}</p>
                            <p className="text-xs text-white/40">{r.role}</p>
                            <p className="text-xs text-white/25 mt-0.5">{r.mutual} mutual · {r.time}</p>
                          </div>
                          <div className="flex gap-2 flex-shrink-0">
                            <button onClick={()=>accept(r.id)} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neon-500/12 border border-neon-500/25 text-neon-400 text-xs font-medium hover:bg-neon-500/20 transition-all">
                              <Check className="h-3.5 w-3.5"/>Accept
                            </button>
                            <button onClick={()=>decline(r.id)} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-medium hover:bg-rose-500/18 transition-all">
                              <X className="h-3.5 w-3.5"/>Decline
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                {pending.out.length>0 && (
                  <div>
                    <p className="section-label mb-3">Sent Requests ({pending.out.length})</p>
                    <div className="space-y-3">
                      {pending.out.map(r=>(
                        <div key={r.id} className="card flex items-center gap-3 p-4">
                          <div className="avatar h-11 w-11 text-sm flex-shrink-0">{r.init}</div>
                          <div className="flex-1 min-w-0">
                            <p className="font-semibold text-white text-sm">{r.name}</p>
                            <p className="text-xs text-white/40">{r.role}</p>
                            <p className="text-xs text-white/25 mt-0.5">Sent {r.time}</p>
                          </div>
                          <span className="badge badge-amber text-[10px]"><Clock className="h-2.5 w-2.5"/>Pending</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                {pending.in.length===0 && pending.out.length===0 && (
                  <div className="flex flex-col items-center justify-center py-24 text-center">
                    <div className="h-14 w-14 rounded-2xl bg-white/5 flex items-center justify-center mb-3"><UserCheck className="h-6 w-6 text-white/20"/></div>
                    <p className="text-white/50 font-medium">All caught up!</p>
                    <p className="text-xs text-white/25 mt-1">No pending connection requests</p>
                  </div>
                )}
              </motion.div>
            )}

            {/* Suggestions tab */}
            {tab==='suggestions' && (
              <motion.div key="suggestions" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} exit={{opacity:0}}>
                <p className="section-label mb-4">People you may know</p>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {SUGGESTIONS.map(s=>(
                    <div key={s.id} className="card-hover flex flex-col items-center text-center p-5 gap-3">
                      <div className="avatar h-14 w-14 text-lg">{s.init}</div>
                      <div>
                        <p className="font-bold text-white text-sm">{s.name}</p>
                        <p className="text-xs text-white/45 mt-0.5">{s.role}</p>
                        <p className="text-xs text-white/25 mt-1.5 px-2 leading-snug">{s.reason}</p>
                      </div>
                      <button className="btn btn-primary w-full py-2 text-xs rounded-xl flex items-center justify-center gap-1.5">
                        <UserPlus className="h-3.5 w-3.5"/>Connect
                      </button>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
