'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { ArrowRight, Users, Star, MessageSquare, Zap, Award, TrendingUp, Globe, Shield, Sparkles, Play, Check, Calendar } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';

const STATS = [
  { value:'24K+', label:'Alumni Connected', color:'text-link-400' },
  { value:'98%',  label:'Success Rate',     color:'text-amber-400' },
  { value:'5.2K', label:'Mentorships',      color:'text-neon-400' },
  { value:'190+', label:'Countries',        color:'text-rose-400' },
];
const FEATURES = [
  { icon:Zap,          title:'AI Matching',         desc:'ML-powered mentor matching on skills, goals, and career trajectory.',   glow:'rgba(108,99,255,0.3)',  grad:'from-link-600 to-link-800' },
  { icon:MessageSquare,title:'Real-Time Chat',       desc:'End-to-end encrypted messaging with reactions, threads, and files.',    glow:'rgba(0,245,160,0.25)',  grad:'from-neon-600 to-neon-800' },
  { icon:TrendingUp,   title:'Career Analytics',     desc:'Track growth, profile views, and industry benchmarks with live charts.',glow:'rgba(255,181,71,0.28)', grad:'from-amber-500 to-amber-700' },
  { icon:Award,        title:'Verified Profiles',    desc:'Institutional verification behind every badge. 100% authentic.',       glow:'rgba(56,189,248,0.28)', grad:'from-sky-500 to-sky-700' },
  { icon:Shield,       title:'Enterprise Security',  desc:'AES-256 encryption, zero-knowledge architecture, GDPR compliant.',     glow:'rgba(255,77,125,0.28)', grad:'from-rose-500 to-rose-700' },
  { icon:Globe,        title:'Global Network',       desc:'24K+ verified alumni across 190+ countries. Instant warm intros.',     glow:'rgba(108,99,255,0.28)', grad:'from-link-500 to-neon-600' },
];
const TESTIMONIALS = [
  { name:'Priya Sharma',   role:'Principal Engineer @ Google',  text:'Found my mentor in 48 hours. Landed my dream role 3 months later. This platform genuinely changed my career.',         init:'PS' },
  { name:'Arjun Mehta',    role:'Co-founder @ DataFlow',        text:'Booked 5 coffee chats in my first week. Two became my co-founders. The quality of connections here is unreal.',         init:'AM' },
  { name:'Riya Desai',     role:'PM @ Notion',                  text:'Went from engineering to PM in 6 months with my mentor\'s help. LinkU literally rewrote my career story.',              init:'RD' },
  { name:'Kiran Bose',     role:'VP Engineering @ Stripe',      text:'As a mentor, I have had 40+ meaningful sessions. Watching mentees grow is the most rewarding thing I do each week.',    init:'KB' },
];

function cn(...c){ return c.filter(Boolean).join(' '); }

function Orb({ color, size, style, dur=15 }) {
  return (
    <motion.div className="absolute rounded-full pointer-events-none"
      style={{ background:color, width:size, height:size, filter:'blur(90px)', ...style }}
      animate={{ y:[0,-24,0], scale:[1,1.07,1] }}
      transition={{ duration:dur, repeat:Infinity, ease:'easeInOut' }} />
  );
}

export default function HomePage() {
  const { scrollY } = useScroll();
  const heroY       = useTransform(scrollY, [0,500], [0,-60]);
  const heroOpacity = useTransform(scrollY, [0,400], [1,0]);
  const [ti, setTi] = useState(0);
  useEffect(()=>{ const t=setInterval(()=>setTi(i=>(i+1)%TESTIMONIALS.length),4200); return ()=>clearInterval(t); },[]);

  return (
    <div className="min-h-screen" style={{background:'var(--color-bg)'}}>
      <div className="fixed inset-0 bg-grid opacity-30 pointer-events-none" />
      <Navbar />

      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center px-4 pt-16 overflow-hidden">
        <Orb color="rgba(108,99,255,0.18)" size="700px" style={{top:'-10%',left:'-8%'}} />
        <Orb color="rgba(0,245,160,0.10)"  size="500px" style={{top:'30%',right:'-5%'}} dur={18} />
        <Orb color="rgba(255,77,125,0.08)" size="400px" style={{bottom:'5%',left:'20%'}} dur={12} />
        <motion.div style={{y:heroY,opacity:heroOpacity}} className="relative z-10 text-center max-w-5xl mx-auto">
          <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.1}}
            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium mb-8"
            style={{background:'rgba(108,99,255,0.1)',border:'1px solid rgba(108,99,255,0.25)',color:'#a5a2ff'}}>
            <Sparkles className="h-3 w-3" />Alumni Network, Rebuilt From Scratch · v2.0
          </motion.div>
          <motion.h1 initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{delay:0.2,duration:0.7}}
            className="text-5xl sm:text-7xl font-black leading-[1.05] tracking-tight mb-6">
            <span className="text-white">Your Network is</span><br />
            <span className="gradient-text">Your Net Worth.</span>
          </motion.h1>
          <motion.p initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.35}}
            className="text-lg sm:text-xl text-white/50 max-w-2xl mx-auto mb-10 leading-relaxed">
            Connect with 24,000+ verified alumni worldwide. Get matched with the perfect mentor.
            Real-time messaging, career analytics, and AI-powered opportunities — one platform.
          </motion.p>
          <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.45}}
            className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/auth/register" className="btn btn-primary px-8 py-3.5 text-base rounded-2xl group flex items-center gap-2">
              Get Started Free <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link href="/directory" className="flex items-center gap-2 px-8 py-3.5 rounded-2xl text-base font-semibold text-white/60 hover:text-white border border-white/10 hover:border-white/20 transition-all">
              <Play className="h-4 w-4" />Browse Network
            </Link>
          </motion.div>
          <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.6}} className="mt-5 text-xs text-white/25">
            Free forever · No credit card · Join 24,000+ alumni
          </motion.p>

          {/* Mock UI */}
          <motion.div initial={{opacity:0,y:60}} animate={{opacity:1,y:0}} transition={{delay:0.7,duration:0.8}} className="relative mt-16 mx-auto max-w-3xl">
            <div className="absolute inset-0 rounded-3xl" style={{background:'radial-gradient(ellipse at 50% 0%,rgba(108,99,255,0.22) 0%,transparent 65%)'}} />
            <div className="glass rounded-3xl p-1 shadow-[0_20px_80px_rgba(0,0,0,0.5)]">
              <div className="rounded-2xl overflow-hidden" style={{background:'rgba(10,10,22,0.9)'}}>
                <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5">
                  <div className="flex gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-rose-500/60"/><span className="h-2.5 w-2.5 rounded-full bg-amber-400/60"/><span className="h-2.5 w-2.5 rounded-full bg-neon-500/60"/></div>
                  <div className="flex-1 mx-4 h-5 rounded-md bg-white/5 flex items-center px-2"><span className="text-[10px] text-white/20">linku.app/dashboard</span></div>
                </div>
                <div className="p-4 grid grid-cols-3 gap-3">
                  {[{l:'Connections',v:'148',d:'+12 this week',c:'text-link-400'},{l:'Messages',v:'24',d:'5 unread',c:'text-neon-400'},{l:'Sessions',v:'7',d:'Next: Mon 3PM',c:'text-amber-400'}].map(s=>(
                    <div key={s.l} className="rounded-xl p-3" style={{background:'rgba(255,255,255,0.04)',border:'1px solid rgba(255,255,255,0.06)'}}>
                      <p className="text-[10px] text-white/30 mb-1">{s.l}</p>
                      <p className={`text-xl font-black ${s.c}`}>{s.v}</p>
                      <p className="text-[9px] text-white/25 mt-0.5">{s.d}</p>
                    </div>
                  ))}
                </div>
                <div className="px-4 pb-4 grid grid-cols-2 gap-2">
                  {[{n:'Priya S.',r:'Google · Eng',o:true},{n:'Arjun M.',r:'DataFlow · CTO',o:false},{n:'Divya K.',r:'DeepMind · ML',o:true},{n:'Rahul G.',r:'Meta · PM',o:true}].map(u=>(
                    <div key={u.n} className="flex items-center gap-2 rounded-xl p-2.5" style={{background:'rgba(255,255,255,0.03)',border:'1px solid rgba(255,255,255,0.05)'}}>
                      <div className="relative h-7 w-7 rounded-lg bg-gradient-to-br from-link-600 to-neon-500 flex items-center justify-center text-[10px] font-bold text-white flex-shrink-0">
                        {u.n.split(' ').map(x=>x[0]).join('')}
                        <span className={`absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full border ${u.o?'bg-neon-500':'bg-white/20'}`} style={{borderColor:'#0a0a18'}}/>
                      </div>
                      <div><p className="text-[10px] font-semibold text-white/80">{u.n}</p><p className="text-[9px] text-white/30">{u.r}</p></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* STATS */}
      <section className="py-20 px-4">
        <div className="mx-auto max-w-4xl grid grid-cols-2 sm:grid-cols-4 gap-4">
          {STATS.map((s,i)=>(
            <motion.div key={s.label} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*0.1}}
              className="card text-center">
              <div className={`text-3xl font-black mb-1 tracking-tight ${s.color}`}>{s.value}</div>
              <div className="text-xs text-white/40 font-medium uppercase tracking-wider">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-24 px-4">
        <div className="mx-auto max-w-6xl">
          <motion.div initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="text-center mb-16">
            <span className="badge badge-link mb-4">Features</span>
            <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">Built for <span className="gradient-text">serious networkers</span></h2>
            <p className="text-white/40 max-w-xl mx-auto">Everything you need to build meaningful professional relationships and accelerate your career.</p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map(({icon:Icon,title,desc,grad,glow},i)=>(
              <motion.div key={title} initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*0.08}}
                className="card-hover group relative overflow-hidden">
                <div className="absolute top-0 right-0 h-32 w-32 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 -translate-y-8 translate-x-8 blur-2xl" style={{background:glow}} />
                <div className={`h-10 w-10 rounded-xl bg-gradient-to-br ${grad} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="h-5 w-5 text-white" />
                </div>
                <h3 className="font-bold text-white mb-2">{title}</h3>
                <p className="text-sm text-white/45 leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-24 px-4">
        <div className="mx-auto max-w-5xl">
          <motion.div initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="text-center mb-16">
            <span className="badge badge-neon mb-4">Process</span>
            <h2 className="text-4xl font-black text-white mb-4">From signup to <span className="gradient-text">first session</span> in minutes</h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {step:'01',title:'Create Profile',   desc:'Tell us your story. AI builds your professional graph automatically.',         border:'border-link-500/25',  bg:'rgba(108,99,255,0.08)'},
              {step:'02',title:'Get Matched',      desc:'Receive curated mentor recommendations scored by compatibility daily.',        border:'border-neon-500/25',  bg:'rgba(0,245,160,0.08)'},
              {step:'03',title:'Connect & Chat',   desc:'Send requests, message in real-time, schedule video sessions in one place.',   border:'border-amber-500/25', bg:'rgba(255,181,71,0.08)'},
              {step:'04',title:'Grow Your Career', desc:'Track progress, earn badges, collect reviews. Become the mentor you needed.',  border:'border-rose-500/25',  bg:'rgba(255,77,125,0.08)'},
            ].map(({step,title,desc,border,bg},i)=>(
              <motion.div key={step} initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*0.1}}
                className={`rounded-2xl p-5 border ${border} relative overflow-hidden`} style={{background:bg}}>
                <div className="text-5xl font-black text-white/5 absolute top-3 right-3 leading-none select-none">{step}</div>
                <span className="text-xs font-bold text-white/30 mb-3 block">{step}</span>
                <h3 className="font-bold text-white mb-2 text-sm">{title}</h3>
                <p className="text-xs text-white/45 leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 px-4">
        <div className="mx-auto max-w-3xl">
          <motion.div initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="text-center mb-12">
            <span className="badge badge-amber mb-4">Testimonials</span>
            <h2 className="text-4xl font-black text-white">Loved by <span className="gradient-text-rose">24,000+ alumni</span></h2>
          </motion.div>
          <div className="relative h-52">
            <AnimatePresence mode="wait">
              <motion.div key={ti} initial={{opacity:0,x:30}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-30}} transition={{duration:0.4}}
                className="card p-8 text-center absolute inset-0 flex flex-col justify-center">
                <p className="text-base text-white/75 leading-relaxed mb-6 italic">"{TESTIMONIALS[ti].text}"</p>
                <div className="flex items-center justify-center gap-3">
                  <div className="avatar h-10 w-10 text-sm">{TESTIMONIALS[ti].init}</div>
                  <div className="text-left">
                    <p className="text-sm font-semibold text-white">{TESTIMONIALS[ti].name}</p>
                    <p className="text-xs text-white/40">{TESTIMONIALS[ti].role}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="flex justify-center gap-2 mt-6">
            {TESTIMONIALS.map((_,i)=>(
              <button key={i} onClick={()=>setTi(i)} className={`h-1.5 rounded-full transition-all duration-300 ${i===ti?'w-8 bg-link-500':'w-1.5 bg-white/20'}`} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-28 px-4 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="h-96 w-96 rounded-full" style={{background:'rgba(108,99,255,0.15)',filter:'blur(100px)'}} />
        </div>
        <div className="mx-auto max-w-3xl text-center relative z-10">
          <motion.div initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true}}>
            <h2 className="text-5xl sm:text-6xl font-black text-white mb-6 leading-tight">
              Ready to build your<br /><span className="gradient-text">dream network?</span>
            </h2>
            <p className="text-white/40 mb-10 text-lg">Join 24,000+ alumni already on LinkU. Free forever.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/auth/register" className="btn btn-primary px-10 py-4 text-base rounded-2xl flex items-center gap-2 group">
                Start for Free <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="/directory" className="btn btn-outline px-8 py-4 rounded-2xl text-base">Explore Network</Link>
            </div>
            <div className="flex items-center justify-center gap-4 mt-8 flex-wrap">
              {['Free forever','No credit card','GDPR compliant','Cancel anytime'].map(t=>(
                <span key={t} className="flex items-center gap-1.5 text-xs text-white/25"><Check className="h-3 w-3 text-neon-500"/>{t}</span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/6 py-10 px-4">
        <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-lg bg-gradient-to-br from-link-500 to-neon-400 flex items-center justify-center">
              <span className="text-white font-black text-sm">L</span>
            </div>
            <span className="font-bold text-white">Link<span className="gradient-text">U</span></span>
            <span className="text-white/20 text-xs ml-2">© {new Date().getFullYear()}</span>
          </div>
          <div className="flex gap-6 text-xs text-white/30">
            {['Privacy','Terms','Security','Contact'].map(l=><a key={l} href="#" className="hover:text-white/60 transition-colors">{l}</a>)}
          </div>
        </div>
      </footer>
    </div>
  );
}
