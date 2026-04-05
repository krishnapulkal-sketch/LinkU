'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, SlidersHorizontal, Grid3X3, List, Users, Star, MapPin, MessageSquare, Zap, X, ChevronRight, Award, TrendingUp, Sparkles } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';

const ALL_USERS = [
  { id:'1', name:'Priya Sharma',   role:'alumni', headline:'Principal Engineer @ Google',    company:'Google',    skills:['Python','ML','Cloud'],  year:2018, rating:4.9, conns:312, online:'online', avail:true,  industry:'Technology', location:'San Francisco, CA', bio:'Ex-ML engineer at multiple unicorns. Love helping students break into Big Tech.',init:'PS', focusAreas:['System Design','Career Growth'], badges:['top_mentor','verified'] },
  { id:'2', name:'Arjun Mehta',    role:'alumni', headline:'Co-founder & CTO @ DataFlow',   company:'DataFlow',  skills:['React','Node.js','PM'], year:2016, rating:4.8, conns:548, online:'busy',   avail:true,  industry:'Technology', location:'Bangalore, India',  bio:'Built & sold 2 startups. Currently scaling DataFlow to Series B.',          init:'AM', focusAreas:['Startup','Leadership'],    badges:['verified'] },
  { id:'3', name:'Neha Patel',     role:'alumni', headline:'Partner @ McKinsey',             company:'McKinsey',  skills:['Strategy','Finance'],   year:2014, rating:4.7, conns:891, online:'offline',avail:false, industry:'Consulting',  location:'New York, NY',      bio:'10+ years in strategy consulting across 4 continents.',                     init:'NP', focusAreas:['Consulting','MBA'],         badges:['verified'] },
  { id:'4', name:'Rahul Gupta',    role:'alumni', headline:'Senior PM @ Meta',               company:'Meta',      skills:['Product','Data','UX'],   year:2019, rating:4.6, conns:203, online:'online', avail:true,  industry:'Technology', location:'Seattle, WA',       bio:'Product leader passionate about consumer social and emerging markets.',      init:'RG', focusAreas:['Product','PM Interviews'],  badges:['open_to_connect'] },
  { id:'5', name:'Divya Krishnan', role:'alumni', headline:'ML Research Scientist @ DeepMind',company:'DeepMind', skills:['ML','Python','Research'],year:2020, rating:4.9, conns:156, online:'online', avail:true,  industry:'Technology', location:'London, UK',        bio:'PhD in ML from Cambridge. Research on large language models and alignment.',  init:'DK', focusAreas:['ML Research','PhD'],        badges:['top_mentor','verified'] },
  { id:'6', name:'Kiran Bose',     role:'alumni', headline:'VP Engineering @ Stripe',        company:'Stripe',    skills:['JS','Systems','Eng Mgmt'],year:2013,rating:4.8, conns:724, online:'busy',   avail:true,  industry:'Finance',    location:'Dublin, Ireland',   bio:'Led engineering teams from 5 to 200+ engineers. Passionate about FinTech.',  init:'KB', focusAreas:['Eng Leadership','FinTech'],  badges:['verified'] },
  { id:'7', name:'Ananya Iyer',    role:'student',headline:'CS Final Year | Intern @ Amazon', company:'Amazon',    skills:['Java','Algo','React'],   year:2025, rating:0,   conns:67,  online:'online', avail:false, industry:'Technology', location:'Hyderabad, India',  bio:'Final year CS student exploring ML and distributed systems.',                init:'AI', focusAreas:[],                           badges:['rising_star'] },
  { id:'8', name:'Vikram Nair',    role:'alumni', headline:'Design Director @ Figma',         company:'Figma',     skills:['Design','Figma','Systems'],year:2017,rating:4.7, conns:445, online:'online', avail:true,  industry:'Design',     location:'San Francisco, CA', bio:'Design leader who has shipped products to 50M+ users. Systems thinking first.',init:'VN', focusAreas:['UX/UI','Portfolio Review'],  badges:['top_mentor'] },
  { id:'9', name:'Meera Subramanian',role:'alumni',headline:'Healthcare AI @ Stanford',      company:'Stanford',  skills:['Python','Healthcare','Research'],year:2015,rating:4.6,conns:289,online:'offline',avail:true, industry:'Healthcare', location:'Palo Alto, CA',    bio:'Building AI tools for early cancer detection. Speaker at NeurIPS, ICML.',   init:'MS', focusAreas:['Research','Healthcare Tech'],badges:['verified'] },
];

const BADGE_META = {
  top_mentor:      { label:'Top Mentor',    color:'text-amber-400', bg:'bg-amber-500/10' },
  verified:        { label:'Verified',      color:'text-sky-400',   bg:'bg-sky-500/10'   },
  rising_star:     { label:'Rising Star',   color:'text-neon-400',  bg:'bg-neon-500/10'  },
  open_to_connect: { label:'Open to Connect',color:'text-link-400', bg:'bg-link-500/10'  },
};

const ONLINE_COLOR = { online:'bg-neon-500', busy:'bg-amber-400', offline:'bg-white/20' };

function cn(...c){ return c.filter(Boolean).join(' '); }

function UserCard({ u, view }) {
  if (view==='list') return (
    <motion.div layout initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}
      className="card-hover flex items-center gap-4 p-4">
      <div className="relative flex-shrink-0">
        <div className="avatar h-12 w-12 text-base">{u.init}</div>
        <span className={`online-dot h-3 w-3 ${ONLINE_COLOR[u.online]}`}/>
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="font-semibold text-white text-sm">{u.name}</p>
            <p className="text-xs text-white/45 mt-0.5">{u.headline}</p>
          </div>
          <div className="flex gap-1 flex-shrink-0">
            {u.badges?.slice(0,2).map(b=>(
              <span key={b} className={`badge text-[10px] ${BADGE_META[b]?.bg} ${BADGE_META[b]?.color}`}>{BADGE_META[b]?.label}</span>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-3 mt-2">
          <div className="flex gap-1.5 flex-wrap">
            {u.skills.slice(0,3).map(s=><span key={s} className="badge badge-ghost text-[10px] px-2 py-0.5">{s}</span>)}
          </div>
          {u.rating>0 && <span className="flex items-center gap-1 text-xs text-amber-400"><Star className="h-3 w-3 fill-amber-400"/>{u.rating}</span>}
          {u.avail && <span className="badge badge-neon text-[10px]"><Zap className="h-2.5 w-2.5"/>Mentoring</span>}
        </div>
      </div>
      <div className="flex gap-2 flex-shrink-0">
        <button className="btn btn-outline py-1.5 px-3 text-xs rounded-lg">Connect</button>
        <button className="btn btn-primary py-1.5 px-3 text-xs rounded-lg">Message</button>
      </div>
    </motion.div>
  );

  return (
    <motion.div layout initial={{opacity:0,scale:0.95}} animate={{opacity:1,scale:1}} exit={{opacity:0,scale:0.95}}
      className="card-hover group relative overflow-hidden flex flex-col">
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{background:'radial-gradient(circle at 50% 0%,rgba(108,99,255,0.08),transparent 70%)'}}/>
      <div className="flex items-start justify-between mb-4">
        <div className="relative">
          <div className="avatar h-13 w-13 text-base" style={{height:'3.25rem',width:'3.25rem'}}>{u.init}</div>
          <span className={`online-dot h-3 w-3 ${ONLINE_COLOR[u.online]}`}/>
        </div>
        {u.avail && (
          <span className="badge badge-neon text-[10px]"><Zap className="h-2.5 w-2.5"/>Mentoring</span>
        )}
      </div>
      <p className="font-bold text-white text-sm leading-snug">{u.name}</p>
      <p className="text-xs text-white/45 mt-0.5 mb-3 line-clamp-2">{u.headline}</p>
      <div className="flex items-center gap-1 flex-wrap mb-3">
        {u.badges?.map(b=>(
          <span key={b} className={`badge text-[10px] ${BADGE_META[b]?.bg} ${BADGE_META[b]?.color}`}>{BADGE_META[b]?.label}</span>
        ))}
      </div>
      <div className="flex gap-1.5 flex-wrap mb-3">
        {u.skills.slice(0,3).map(s=><span key={s} className="badge badge-ghost text-[10px] px-2 py-0.5">{s}</span>)}
        {u.skills.length>3 && <span className="badge badge-ghost text-[10px] px-2 py-0.5">+{u.skills.length-3}</span>}
      </div>
      <div className="flex items-center justify-between text-xs text-white/30 mt-auto pt-3 border-t border-white/6">
        {u.rating>0 && <span className="flex items-center gap-1 text-amber-400"><Star className="h-3 w-3 fill-amber-400"/>{u.rating}</span>}
        <span className="flex items-center gap-1"><Users className="h-3 w-3"/>{u.conns}</span>
        {u.location && <span className="flex items-center gap-1 truncate ml-auto"><MapPin className="h-3 w-3 flex-shrink-0"/>{u.location.split(',')[0]}</span>}
      </div>
      <div className="flex gap-2 mt-4">
        <button className="btn btn-outline flex-1 py-2 text-xs rounded-lg">Connect</button>
        <button className="btn btn-primary flex-1 py-2 text-xs rounded-lg">Message</button>
      </div>
    </motion.div>
  );
}

export default function DirectoryPage() {
  const [q, setQ]           = useState('');
  const [view, setView]     = useState('grid');
  const [industry, setIndustry] = useState('All');
  const [avail, setAvail]   = useState(false);
  const [roleF, setRoleF]   = useState('all');
  const [sort, setSort]     = useState('rating');

  const INDUSTRIES = ['All', ...new Set(ALL_USERS.map(u=>u.industry))];

  let users = ALL_USERS.filter(u=> {
    if (q && !u.name.toLowerCase().includes(q.toLowerCase()) && !u.headline.toLowerCase().includes(q.toLowerCase()) && !u.skills.some(s=>s.toLowerCase().includes(q.toLowerCase()))) return false;
    if (industry!=='All' && u.industry!==industry) return false;
    if (avail && !u.avail) return false;
    if (roleF!=='all' && u.role!==roleF) return false;
    return true;
  }).sort((a,b)=>{
    if (sort==='rating')  return b.rating-a.rating;
    if (sort==='conns')   return b.conns-a.conns;
    if (sort==='name')    return a.name.localeCompare(b.name);
    return 0;
  });

  return (
    <div className="min-h-screen" style={{background:'var(--color-bg)'}}>
      <div className="fixed inset-0 bg-grid opacity-25 pointer-events-none"/>
      <Navbar/>
      <main className="relative z-10 pt-24 pb-20 px-4">
        <div className="mx-auto max-w-7xl">

          {/* Header */}
          <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="mb-8">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="h-4 w-4 text-link-400"/>
              <span className="badge badge-link text-xs">AI-Powered Matching</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-white mb-2">Discover Your Network</h1>
            <p className="text-white/40">Connect with {ALL_USERS.length}+ verified alumni and students worldwide</p>
          </motion.div>

          {/* Search + filters */}
          <motion.div initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:0.1}} className="flex flex-col sm:flex-row gap-3 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-white/25 pointer-events-none"/>
              <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search by name, skill, company..." className="input pl-10"/>
            </div>
            <div className="flex gap-2 flex-wrap">
              <select value={industry} onChange={e=>setIndustry(e.target.value)} className="input py-2 px-3 text-sm w-auto cursor-pointer">
                {INDUSTRIES.map(i=><option key={i} value={i}>{i}</option>)}
              </select>
              <select value={roleF} onChange={e=>setRoleF(e.target.value)} className="input py-2 px-3 text-sm w-auto cursor-pointer">
                <option value="all">All Roles</option>
                <option value="alumni">Alumni</option>
                <option value="student">Students</option>
              </select>
              <select value={sort} onChange={e=>setSort(e.target.value)} className="input py-2 px-3 text-sm w-auto cursor-pointer">
                <option value="rating">Top Rated</option>
                <option value="conns">Most Connected</option>
                <option value="name">Name A-Z</option>
              </select>
              <button onClick={()=>setAvail(a=>!a)}
                className={cn('flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium border transition-all', avail?'bg-neon-500/12 border-neon-500/30 text-neon-400':'bg-white/5 border-white/10 text-white/50 hover:text-white')}>
                <Zap className="h-3.5 w-3.5"/>Mentoring
              </button>
              <div className="flex rounded-xl overflow-hidden border border-white/10">
                {[{v:'grid',I:Grid3X3},{v:'list',I:List}].map(({v,I})=>(
                  <button key={v} onClick={()=>setView(v)} className={cn('flex items-center justify-center h-9 w-9 transition-colors', view===v?'bg-link-500/20 text-link-400':'text-white/30 hover:text-white hover:bg-white/5')}>
                    <I className="h-4 w-4"/>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Results count */}
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm text-white/35">{users.length} result{users.length!==1?'s':''}</p>
            {(q||avail||industry!=='All'||roleF!=='all') && (
              <button onClick={()=>{setQ('');setAvail(false);setIndustry('All');setRoleF('all');}} className="flex items-center gap-1 text-xs text-rose-400 hover:text-rose-300 transition-colors">
                <X className="h-3 w-3"/>Clear filters
              </button>
            )}
          </div>

          {/* Grid/List */}
          <AnimatePresence mode="wait">
            {users.length===0 ? (
              <motion.div key="empty" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="flex flex-col items-center justify-center py-24 text-center">
                <div className="h-14 w-14 rounded-2xl bg-white/5 flex items-center justify-center mb-3">
                  <Users className="h-6 w-6 text-white/20"/>
                </div>
                <p className="text-white/50 font-medium mb-1">No results found</p>
                <p className="text-xs text-white/25">Try adjusting your search or filters</p>
              </motion.div>
            ) : (
              <motion.div key={view} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}
                className={view==='grid' ? 'grid sm:grid-cols-2 lg:grid-cols-3 gap-4' : 'flex flex-col gap-3'}>
                {users.map(u=><UserCard key={u.id} u={u} view={view}/>)}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
