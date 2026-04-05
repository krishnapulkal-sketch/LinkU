'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { signIn } from 'next-auth/react';
import { motion } from 'framer-motion';
import { Mail, Lock, ArrowRight, Github, Chrome, Eye, EyeOff } from 'lucide-react';
import toast from 'react-hot-toast';

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email:'', password:'' });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const res = await signIn('credentials', { ...form, redirect:false });
    setLoading(false);
    if (res?.error) { toast.error(res.error); return; }
    toast.success('Welcome back!');
    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4" style={{background:'var(--color-bg)'}}>
      <div className="fixed inset-0 bg-grid opacity-25 pointer-events-none"/>
      <div className="absolute top-1/4 left-1/4 h-96 w-96 rounded-full pointer-events-none" style={{background:'rgba(108,99,255,0.12)',filter:'blur(100px)'}}/>
      <div className="absolute bottom-1/4 right-1/4 h-64 w-64 rounded-full pointer-events-none" style={{background:'rgba(0,245,160,0.08)',filter:'blur(80px)'}}/>

      <motion.div initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} className="w-full max-w-md relative z-10">
        <Link href="/" className="flex items-center justify-center gap-2 mb-8">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-link-500 to-neon-400 shadow-[0_0_20px_rgba(108,99,255,0.4)] flex items-center justify-center">
            <span className="text-white font-black text-xl">L</span>
          </div>
          <span className="font-bold text-2xl text-white">Link<span className="gradient-text">U</span></span>
        </Link>

        <div className="card p-8" style={{border:'1px solid rgba(108,99,255,0.15)'}}>
          <h1 className="text-2xl font-black text-white mb-1">Welcome back</h1>
          <p className="text-white/40 text-sm mb-8">Sign in to your LinkU account</p>

          <div className="grid grid-cols-2 gap-3 mb-6">
            <button onClick={()=>signIn('google',{callbackUrl:'/dashboard'})} className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-white/10 bg-white/4 hover:bg-white/7 text-sm text-white/70 hover:text-white transition-all">
              <Chrome className="h-4 w-4"/> Google
            </button>
            <button onClick={()=>signIn('github',{callbackUrl:'/dashboard'})} className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-white/10 bg-white/4 hover:bg-white/7 text-sm text-white/70 hover:text-white transition-all">
              <Github className="h-4 w-4"/> GitHub
            </button>
          </div>

          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px bg-white/8"/>
            <span className="text-xs text-white/25">or continue with email</span>
            <div className="flex-1 h-px bg-white/8"/>
          </div>

          <form onSubmit={submit} className="flex flex-col gap-4">
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-white/25 pointer-events-none"/>
              <input type="email" placeholder="Email address" required value={form.email}
                onChange={e=>setForm(f=>({...f,email:e.target.value}))}
                className="input pl-10"/>
            </div>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-white/25 pointer-events-none"/>
              <input type={showPw?'text':'password'} placeholder="Password" required value={form.password}
                onChange={e=>setForm(f=>({...f,password:e.target.value}))}
                className="input pl-10 pr-10"/>
              <button type="button" onClick={()=>setShowPw(s=>!s)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/25 hover:text-white/60 transition-colors">
                {showPw ? <EyeOff className="h-4 w-4"/> : <Eye className="h-4 w-4"/>}
              </button>
            </div>
            <div className="flex justify-end">
              <Link href="/auth/forgot" className="text-xs text-link-400 hover:text-link-300 transition-colors">Forgot password?</Link>
            </div>
            <button type="submit" disabled={loading} className="btn btn-primary w-full py-3 rounded-xl flex items-center justify-center gap-2 group mt-1">
              {loading ? <span className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white animate-spin"/> : <>Sign In <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform"/></>}
            </button>
          </form>

          <p className="text-center text-sm text-white/35 mt-6">
            No account? <Link href="/auth/register" className="text-link-400 hover:text-link-300 font-medium transition-colors">Create one free</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
