'use client';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Briefcase, GraduationCap, Edit3, Star, Users, Zap, Award, Plus, Link2, Github, Linkedin, Twitter, Globe, Camera, TrendingUp, Eye, X, Save, Check, Loader2 } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import { getInitials } from '@/lib/utils';

const SKILLS = ['Python','Machine Learning','React','System Design','Product Strategy','Leadership','Data Science','Cloud Architecture','Node.js','TypeScript'];
const EXP = [
  { title:'Software Engineer', company:'Google',    period:'2022–Present', desc:'Working on ML infrastructure for Google Search ranking systems at scale.' },
  { title:'SWE Intern',        company:'Microsoft', period:'Summer 2021',  desc:'Contributed to Azure cloud services. Built real-time monitoring dashboard.' },
];
const EDU = [
  { degree:'B.Tech Computer Science', institution:'TKREC', period:'2018–2022', grade:'9.1 CGPA' },
];

export default function ProfilePage() {
  const { data:session, status, update } = useSession();
  const router = useRouter();
  const avatarInputRef = useRef(null);
  const coverInputRef  = useRef(null);

  // Profile data from API
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  // Bio inline edit
  const [editBio, setEditBio] = useState(false);
  const [bio, setBio] = useState('');

  // Avatar/cover upload state
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [uploadingCover, setUploadingCover]   = useState(false);
  const [avatarUrl, setAvatarUrl] = useState(null);
  const [coverUrl, setCoverUrl]   = useState(null);

  // Edit profile modal
  const [editOpen, setEditOpen] = useState(false);
  const [editFields, setEditFields] = useState({});
  const [saving, setSaving] = useState(false);
  const [saved, setSaved]   = useState(false);

  useEffect(() => { if (status === 'unauthenticated') router.push('/auth/login'); }, [status, router]);

  useEffect(() => {
    if (status === 'authenticated') {
      fetch('/api/profile')
        .then(r => r.json())
        .then(d => {
          if (d.user) {
            setProfile(d.user);
            setBio(d.user.bio || '');
            setAvatarUrl(d.user.image || null);
            setCoverUrl(d.user.coverImage || null);
            setEditFields({
              name: d.user.name || '',
              headline: d.user.headline || '',
              bio: d.user.bio || '',
              location: d.user.location || '',
              currentRole: d.user.currentRole || '',
              currentCompany: d.user.currentCompany || '',
              industry: d.user.industry || '',
              department: d.user.department || '',
            });
          }
        })
        .finally(() => setLoading(false));
    }
  }, [status]);

  // ── Photo upload ──────────────────────────────────────────────
  async function handleFileUpload(e, type) {
    const file = e.target.files?.[0];
    if (!file) return;
    const setter = type === 'cover' ? setUploadingCover : setUploadingAvatar;
    setter(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      fd.append('type', type);
      const res  = await fetch('/api/upload', { method: 'POST', body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      if (type === 'cover') setCoverUrl(data.url);
      else { setAvatarUrl(data.url); await update(); }
    } catch (err) {
      alert(err.message || 'Upload failed');
    } finally {
      setter(false);
      e.target.value = '';
    }
  }

  // ── Save bio ──────────────────────────────────────────────────
  async function saveBio() {
    await fetch('/api/profile', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ bio }),
    });
    setEditBio(false);
    setProfile(p => ({ ...p, bio }));
  }

  // ── Save edit modal ───────────────────────────────────────────
  async function saveEditProfile() {
    setSaving(true);
    try {
      const res  = await fetch('/api/profile', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editFields),
      });
      const data = await res.json();
      if (res.ok) {
        setProfile(p => ({ ...p, ...editFields }));
        setBio(editFields.bio);
        await update({ name: editFields.name });
        setSaved(true);
        setTimeout(() => { setSaved(false); setEditOpen(false); }, 1200);
      }
    } finally {
      setSaving(false);
    }
  }

  if (status === 'loading' || !session) return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--color-bg)' }}>
      <div className="h-8 w-8 rounded-full border-2 border-white/10 border-t-link-500 animate-spin" />
    </div>
  );

  const displayName    = profile?.name    || session.user.name  || '';
  const displayHeadline = profile?.headline || '';
  const displayLocation = profile?.location || '';
  const displayRole     = profile?.currentRole || '';
  const displayCompany  = profile?.currentCompany || '';
  const displaySkills   = profile?.skills || SKILLS;

  return (
    <div className="min-h-screen" style={{background:'var(--color-bg)'}}>
      <div className="fixed inset-0 bg-grid opacity-20 pointer-events-none"/>
      <Navbar/>

      {/* Hidden file inputs */}
      <input ref={avatarInputRef} type="file" accept="image/*" className="hidden" onChange={e => handleFileUpload(e, 'avatar')} />
      <input ref={coverInputRef}  type="file" accept="image/*" className="hidden" onChange={e => handleFileUpload(e, 'cover')} />

      {/* Edit Profile Modal */}
      {editOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setEditOpen(false)} />
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative z-10 card p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-bold text-white">Edit Profile</h2>
              <button onClick={() => setEditOpen(false)} className="h-8 w-8 rounded-xl bg-white/6 flex items-center justify-center text-white/40 hover:text-white">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-4">
              {[
                { key: 'name',           label: 'Full Name',      placeholder: 'Your name' },
                { key: 'headline',       label: 'Headline',       placeholder: 'e.g. Software Engineer at Google' },
                { key: 'location',       label: 'Location',       placeholder: 'e.g. Hyderabad, India' },
                { key: 'currentRole',    label: 'Current Role',   placeholder: 'e.g. Software Engineer' },
                { key: 'currentCompany', label: 'Company',        placeholder: 'e.g. Google' },
                { key: 'industry',       label: 'Industry',       placeholder: 'e.g. Technology' },
                { key: 'department',     label: 'Department',     placeholder: 'e.g. Engineering' },
              ].map(({ key, label, placeholder }) => (
                <div key={key}>
                  <label className="block text-xs font-medium text-white/50 mb-1.5">{label}</label>
                  <input
                    value={editFields[key] || ''}
                    onChange={e => setEditFields(f => ({ ...f, [key]: e.target.value }))}
                    className="input w-full"
                    placeholder={placeholder}
                  />
                </div>
              ))}
              <div>
                <label className="block text-xs font-medium text-white/50 mb-1.5">Bio</label>
                <textarea
                  value={editFields.bio || ''}
                  onChange={e => setEditFields(f => ({ ...f, bio: e.target.value }))}
                  rows={4}
                  className="input resize-none w-full text-sm leading-relaxed"
                  placeholder="Tell your story…"
                />
              </div>
            </div>
            <div className="flex gap-2 mt-5">
              <button onClick={saveEditProfile} disabled={saving} className="btn btn-primary py-2 px-5 rounded-xl flex items-center gap-2">
                {saved ? <><Check className="h-4 w-4" />Saved!</> : saving ? <><Loader2 className="h-4 w-4 animate-spin" />Saving…</> : <><Save className="h-4 w-4" />Save Changes</>}
              </button>
              <button onClick={() => setEditOpen(false)} className="btn btn-ghost py-2 px-4 rounded-xl text-sm">Cancel</button>
            </div>
          </motion.div>
        </div>
      )}

      <main className="relative z-10 pt-16">
        {/* Cover */}
        <div className="h-52 sm:h-64 relative overflow-hidden" style={{
          background: coverUrl
            ? `url(${coverUrl}) center/cover no-repeat`
            : 'linear-gradient(135deg,rgba(108,99,255,0.3) 0%,rgba(0,245,160,0.12) 50%,rgba(255,77,125,0.1) 100%)'
        }}>
          <div className="absolute inset-0 bg-grid opacity-20"/>
          {!coverUrl && <div className="absolute top-1/4 left-1/3 w-64 h-64 rounded-full" style={{background:'rgba(108,99,255,0.2)',filter:'blur(60px)'}}/>}
          <button
            onClick={() => coverInputRef.current?.click()}
            disabled={uploadingCover}
            className="absolute top-4 right-4 flex items-center gap-2 px-3 py-2 rounded-xl text-xs text-white/60 hover:text-white transition-colors border border-white/10"
            style={{background:'rgba(0,0,0,0.3)'}}
          >
            {uploadingCover ? <Loader2 className="h-3 w-3 animate-spin"/> : <Camera className="h-3 w-3"/>}
            {uploadingCover ? 'Uploading…' : 'Edit Cover'}
          </button>
        </div>

        <div className="mx-auto max-w-5xl px-4">
          <div className="relative -mt-16 sm:-mt-20">

            {/* Main card */}
            <div className="card p-6 mb-5">
              <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-5">
                <div className="relative -mt-20 sm:-mt-24 flex-shrink-0">
                  <div className="h-24 w-24 sm:h-28 sm:w-28 rounded-2xl bg-gradient-to-br from-link-500 to-neon-400 flex items-center justify-center text-3xl font-black text-white border-4 overflow-hidden" style={{borderColor:'var(--color-bg)'}}>
                    {avatarUrl
                      ? <img src={avatarUrl} alt="" className="h-full w-full object-cover"/>
                      : getInitials(displayName)
                    }
                  </div>
                  <span className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full bg-neon-500 border-2" style={{borderColor:'var(--color-bg)'}}/>
                  <button
                    onClick={() => avatarInputRef.current?.click()}
                    disabled={uploadingAvatar}
                    className="absolute -top-1 -right-1 h-7 w-7 rounded-full bg-link-500 flex items-center justify-center hover:bg-link-400 transition-colors"
                  >
                    {uploadingAvatar ? <Loader2 className="h-3.5 w-3.5 text-white animate-spin"/> : <Camera className="h-3.5 w-3.5 text-white"/>}
                  </button>
                </div>

                <div className="flex-1 min-w-0 pt-0 sm:pt-0">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h1 className="text-2xl font-black text-white">{displayName}</h1>
                        <span className="badge badge-link text-[10px] capitalize">{profile?.role || session.user.role}</span>
                        <span className="badge badge-neon text-[10px]">✓ Verified</span>
                      </div>
                      <p className="text-white/50 text-sm mt-1">{displayHeadline || 'Add a headline'}</p>
                      <div className="flex items-center gap-4 mt-2 text-xs text-white/35">
                        {displayLocation && <span className="flex items-center gap-1"><MapPin className="h-3 w-3"/>{displayLocation}</span>}
                        {displayCompany  && <span className="flex items-center gap-1"><Briefcase className="h-3 w-3"/>{displayCompany}</span>}
                        {profile?.graduationYear && <span className="flex items-center gap-1"><GraduationCap className="h-3 w-3"/>Class of {profile.graduationYear}</span>}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => setEditOpen(true)} className="btn btn-outline py-2 px-4 text-sm rounded-xl flex items-center gap-2">
                        <Edit3 className="h-3.5 w-3.5"/>Edit Profile
                      </button>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="flex gap-6 mt-4">
                    {[
                      {v: profile?.connectionsCount ?? '—', l:'Connections'},
                      {v:'4.8', l:'Rating'},
                      {v: profile?.profileViews ?? '—', l:'Views'},
                    ].map(({v,l})=>(
                      <div key={l} className="text-center">
                        <p className="text-lg font-black text-white">{v}</p>
                        <p className="text-[10px] text-white/35">{l}</p>
                      </div>
                    ))}
                  </div>

                  {/* Social */}
                  <div className="flex gap-2 mt-4">
                    {[Github,Linkedin,Twitter,Globe].map((Icon,i)=>(
                      <button key={i} className="h-8 w-8 rounded-lg bg-white/5 border border-white/8 flex items-center justify-center text-white/40 hover:text-white hover:border-white/20 transition-all">
                        <Icon className="h-3.5 w-3.5"/>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-5">
              {/* Left column */}
              <div className="space-y-4">
                {/* Profile completion */}
                <div className="card p-5">
                  <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2"><TrendingUp className="h-4 w-4 text-link-400"/>Profile Strength</h3>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-white/40">Completion</span>
                    <span className="text-sm font-bold text-neon-400">{profile?.profileCompletion ?? 0}%</span>
                  </div>
                  <div className="progress-bar mb-4"><div className="progress-fill" style={{width:`${profile?.profileCompletion ?? 0}%`}}/></div>
                  <div className="space-y-2">
                    {[
                      {l:'Add profile photo',   done: !!avatarUrl},
                      {l:'Complete bio',        done: !!(profile?.bio)},
                      {l:'Add work experience', done: !!(profile?.experience?.length)},
                      {l:'List your skills',    done: !!(profile?.skills?.length)},
                      {l:'Link social profiles',done: !!(profile?.socialLinks && Object.values(profile.socialLinks).some(Boolean))},
                    ].map(({l,done})=>(
                      <div key={l} className="flex items-center gap-2">
                        <div className={`h-4 w-4 rounded-full flex items-center justify-center flex-shrink-0 ${done?'bg-neon-500/20':'bg-white/6'}`}>
                          {done && <span className="text-[10px] text-neon-400">✓</span>}
                        </div>
                        <span className={`text-xs ${done?'text-white/25 line-through':'text-white/55'}`}>{l}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Skills */}
                <div className="card p-5">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-semibold text-white">Skills</h3>
                    <button onClick={() => setEditOpen(true)} className="h-6 w-6 rounded-lg bg-white/6 flex items-center justify-center text-white/40 hover:text-white"><Plus className="h-3.5 w-3.5"/></button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {(displaySkills.length ? displaySkills : SKILLS).map(s=>(
                      <span key={s} className="badge badge-ghost text-xs px-2.5 py-1">{s}</span>
                    ))}
                  </div>
                </div>

                {/* Mentorship */}
                <div className="card p-5">
                  <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2"><Zap className="h-4 w-4 text-neon-400"/>Mentorship</h3>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs text-white/50">Available for mentoring</span>
                    <div className={`h-5 w-9 rounded-full flex items-center px-1 cursor-pointer border ${profile?.mentorAvailable ? 'bg-neon-500/20 border-neon-500/30' : 'bg-white/5 border-white/10'}`}>
                      <div className={`h-3 w-3 rounded-full transition-all ${profile?.mentorAvailable ? 'bg-neon-400 translate-x-3.5' : 'bg-white/30'}`}/>
                    </div>
                  </div>
                  {profile?.mentorFocusAreas?.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      {profile.mentorFocusAreas.map(a=><span key={a} className="badge badge-neon text-[10px]">{a}</span>)}
                    </div>
                  )}
                </div>
              </div>

              {/* Right 2 columns */}
              <div className="lg:col-span-2 space-y-4">
                {/* Bio */}
                <div className="card p-5">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-semibold text-white">About</h3>
                    <button onClick={()=>setEditBio(e=>!e)} className="h-6 w-6 rounded-lg bg-white/6 flex items-center justify-center text-white/40 hover:text-white">
                      <Edit3 className="h-3.5 w-3.5"/>
                    </button>
                  </div>
                  {editBio ? (
                    <div>
                      <textarea value={bio} onChange={e=>setBio(e.target.value)} rows={4} className="input resize-none text-sm leading-relaxed w-full"/>
                      <div className="flex gap-2 mt-2">
                        <button onClick={saveBio} className="btn btn-primary py-1.5 px-4 text-xs rounded-lg">Save</button>
                        <button onClick={()=>setEditBio(false)} className="btn btn-ghost py-1.5 px-4 text-xs rounded-lg">Cancel</button>
                      </div>
                    </div>
                  ) : (
                    <p className="text-sm text-white/60 leading-relaxed">{bio || <span className="text-white/25 italic">No bio yet — click edit to add one</span>}</p>
                  )}
                </div>

                {/* Experience */}
                <div className="card p-5">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-semibold text-white flex items-center gap-2"><Briefcase className="h-4 w-4 text-white/40"/>Experience</h3>
                    <button onClick={() => setEditOpen(true)} className="h-6 w-6 rounded-lg bg-white/6 flex items-center justify-center text-white/40 hover:text-white"><Plus className="h-3.5 w-3.5"/></button>
                  </div>
                  <div className="space-y-4">
                    {(profile?.experience?.length ? profile.experience : EXP).map((e,i)=>(
                      <div key={i} className="flex gap-3">
                        <div className="h-9 w-9 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0 border border-white/8">
                          <Briefcase className="h-4 w-4 text-white/30"/>
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-white">{e.title}</p>
                          <p className="text-xs text-link-400">{e.company} · {e.period}</p>
                          <p className="text-xs text-white/40 mt-1 leading-relaxed">{e.desc || e.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Education */}
                <div className="card p-5">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-semibold text-white flex items-center gap-2"><GraduationCap className="h-4 w-4 text-white/40"/>Education</h3>
                    <button onClick={() => setEditOpen(true)} className="h-6 w-6 rounded-lg bg-white/6 flex items-center justify-center text-white/40 hover:text-white"><Plus className="h-3.5 w-3.5"/></button>
                  </div>
                  {(profile?.education?.length ? profile.education : EDU).map((e,i)=>(
                    <div key={i} className="flex gap-3">
                      <div className="h-9 w-9 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0 border border-white/8">
                        <GraduationCap className="h-4 w-4 text-white/30"/>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-white">{e.degree}</p>
                        <p className="text-xs text-link-400">{e.institution} · {e.period}</p>
                        <p className="text-xs text-white/40 mt-0.5">{e.grade}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
