'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { signIn } from 'next-auth/react';
import { motion } from 'framer-motion';
import { User, Mail, Lock, ArrowRight, Github, Chrome, Eye, EyeOff, GraduationCap, Briefcase } from 'lucide-react';
import toast from 'react-hot-toast';

const DEPARTMENTS = ['Computer Science','Information Technology','Electrical Engineering','Mechanical Engineering','Business Administration','Data Science','Other'];
const YEARS = Array.from({length:10},(_,i)=>new Date().getFullYear()-i+2);

export default function RegisterPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name:'', email:'', password:'', role:'student', department:'', graduationYear:'' });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const set = (k,v) => setForm(f=>({...f,[k]:v}));

  const submit = async (e) => {
    e.preventDefault();
    if (step === 1) { setStep(2); return; }
    setLoading(true);
    try {
      const res = await fetch('/api/auth/register', { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(form) });
      const data = await res.json();
      if (!res.ok) { toast.error(data.error); setLoading(false); return; }
      toast.success('Account created!');
      await signIn('credentials', { email:form.email, password:form.password, redirect:false });
      router.push('/dashboard');
    } catch { toast.error('Something went wrong'); setLoading(false); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8" style={{background:'var(--color-bg)'}}>
      <div className="fixed inset-0 bg-grid opacity-25 pointer-events-none"/>
      <div className="absolute top-1/4 right-1/4 h-96 w-96 rounded-full pointer-events-none" style={{background:'rgba(0,245,160,0.1)',filter:'blur(100px)'}}/>
      <div className="absolute bottom-1/3 left-1/4 h-64 w-64 rounded-full pointer-events-none" style={{background:'rgba(108,99,255,0.12)',filter:'blur(80px)'}}/>

      <motion.div initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} className="w-full max-w-md relative z-10">
        <Link href="/" className="flex items-center justify-center gap-2 mb-8">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-link-500 to-neon-400 shadow-[0_0_20px_rgba(108,99,255,0.4)] flex items-center justify-center">
            <span className="text-white font-black text-xl">L</span>
          </div>
          <span className="font-bold text-2xl text-white">Link<span className="gradient-text">U</span></span>
        </Link>

        <div className="card p-8" style={{border:'1px solid rgba(108,99,255,0.15)'}}>
          {/* Progress */}
          <div className="flex items-center gap-3 mb-6">
            {[1,2].map(s=>(
              <div key={s} className="flex items-center gap-2 flex-1">
                <div className={`h-6 w-6 rounded-full flex items-center justify-center text-xs font-bold transition-all ${step>=s?'bg-link-500 text-white':'bg-white/8 text-white/30'}`}>{s}</div>
                {s<2 && <div className={`flex-1 h-0.5 transition-all ${step>s?'bg-link-500':'bg-white/8'}`}/>}
              </div>
            ))}
          </div>

          <h1 className="text-2xl font-black text-white mb-1">{step===1?'Create account':'Your details'}</h1>
          <p className="text-white/40 text-sm mb-8">{step===1?'Join 24,000+ alumni on LinkU':'Tell us more about yourself'}</p>

          {step===1 && (
            <div className="grid grid-cols-2 gap-3 mb-6">
              <button onClick={()=>signIn('google',{callbackUrl:'/dashboard'})} className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-white/10 bg-white/4 hover:bg-white/7 text-sm text-white/70 hover:text-white transition-all">
                <Chrome className="h-4 w-4"/> Google
              </button>
              <button onClick={()=>signIn('github',{callbackUrl:'/dashboard'})} className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-white/10 bg-white/4 hover:bg-white/7 text-sm text-white/70 hover:text-white transition-all">
                <Github className="h-4 w-4"/> GitHub
              </button>
            </div>
          )}

          {step===1 && (
            <div className="flex items-center gap-3 mb-6">
              <div className="flex-1 h-px bg-white/8"/>
              <span className="text-xs text-white/25">or with email</span>
              <div className="flex-1 h-px bg-white/8"/>
            </div>
          )}

          <form onSubmit={submit} className="flex flex-col gap-4">
            {step===1 ? (<>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-white/25 pointer-events-none"/>
                <input type="text" placeholder="Full name" required value={form.name} onChange={e=>set('name',e.target.value)} className="input pl-10"/>
              </div>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-white/25 pointer-events-none"/>
                <input type="email" placeholder="Email address" required value={form.email} onChange={e=>set('email',e.target.value)} className="input pl-10"/>
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-white/25 pointer-events-none"/>
                <input type={showPw?'text':'password'} placeholder="Password (min 8 chars)" required minLength={8} value={form.password} onChange={e=>set('password',e.target.value)} className="input pl-10 pr-10"/>
                <button type="button" onClick={()=>setShowPw(s=>!s)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/25 hover:text-white/60">
                  {showPw?<EyeOff className="h-4 w-4"/>:<Eye className="h-4 w-4"/>}
                </button>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[{v:'student',l:'Student',i:GraduationCap},{v:'alumni',l:'Alumni',i:Briefcase}].map(({v,l,i:Icon})=>(
                  <button key={v} type="button" onClick={()=>set('role',v)}
                    className={`flex items-center gap-2 px-4 py-3 rounded-xl border text-sm font-medium transition-all ${form.role===v?'border-link-500/50 bg-link-500/12 text-link-300':'border-white/10 bg-white/4 text-white/50 hover:text-white hover:border-white/20'}`}>
                    <Icon className="h-4 w-4"/>{l}
                  </button>
                ))}
              </div>
            </>) : (<>
              <div className="relative">
                <GraduationCap className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-white/25 pointer-events-none"/>
                <select value={form.department} onChange={e=>set('department',e.target.value)} className="input pl-10 appearance-none cursor-pointer">
                  <option value="">Select department</option>
                  {DEPARTMENTS.map(d=><option key={d} value={d}>{d}</option>)}
                </select>
              </div>
              <div className="relative">
                <select value={form.graduationYear} onChange={e=>set('graduationYear',e.target.value)} className="input appearance-none cursor-pointer">
                  <option value="">Graduation year</option>
                  {YEARS.map(y=><option key={y} value={y}>{y}</option>)}
                </select>
              </div>
              <p className="text-xs text-white/30">These help us match you with relevant alumni and mentors.</p>
            </>)}

            <button type="submit" disabled={loading} className="btn btn-primary w-full py-3 rounded-xl flex items-center justify-center gap-2 group mt-1">
              {loading
                ? <span className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white animate-spin"/>
                : <>{step===1?'Continue':'Create Account'} <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform"/></>
              }
            </button>

            {step===2 && (
              <button type="button" onClick={()=>setStep(1)} className="btn btn-ghost w-full py-2.5 rounded-xl text-sm">← Back</button>
            )}
          </form>

          {step===1 && (
            <p className="text-center text-sm text-white/35 mt-6">
              Already on LinkU? <Link href="/auth/login" className="text-link-400 hover:text-link-300 font-medium transition-colors">Sign in</Link>
            </p>
          )}
        </div>
      </motion.div>
    </div>
  );
}
