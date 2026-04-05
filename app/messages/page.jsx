'use client';
import { useState, useRef, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Send, Phone, Video, MoreVertical, Smile, Paperclip, ChevronLeft, MessageSquare, Check, CheckCheck, Mic, Image as ImgIcon, Star, Pin } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import { getInitials, formatRelativeTime, formatMessageTime } from '@/lib/utils';

const CONVOS = [
  { id:'1', name:'Priya Sharma',    role:'Principal Engineer @ Google',    lastMsg:"Let's schedule a session!",      time:new Date(Date.now()-2*3600000), unread:2, online:true,  init:'PS', pinned:true },
  { id:'2', name:'Arjun Mehta',     role:'CTO @ DataFlow',                 lastMsg:'Great question on system design',time:new Date(Date.now()-5*3600000), unread:0, online:false, init:'AM', pinned:false },
  { id:'3', name:'Divya Krishnan',  role:'ML Researcher @ DeepMind',       lastMsg:'Session confirmed Monday 3PM!',  time:new Date(Date.now()-24*3600000),unread:1, online:true,  init:'DK', pinned:false },
  { id:'4', name:'Vikram Nair',     role:'Design Director @ Figma',        lastMsg:'Check out this Figma resource', time:new Date(Date.now()-2*86400000), unread:0, online:false, init:'VN', pinned:false },
  { id:'5', name:'Neha Patel',      role:'Partner @ McKinsey',             lastMsg:'Happy to help with consulting!',time:new Date(Date.now()-3*86400000), unread:0, online:false, init:'NP', pinned:false },
];

const MSGS = {
  '1': [
    { id:'m1', from:'other', text:"Hi! I saw you're interested in ML engineering. Your projects look impressive.", time:new Date(Date.now()-3600000*5) },
    { id:'m2', from:'me',    text:"Thank you so much! I've been following your work at Google for a while. Really inspiring.", time:new Date(Date.now()-3600000*4.8) },
    { id:'m3', from:'other', text:"I'd love to help. What's your current background and where do you want to be in 2 years?", time:new Date(Date.now()-3600000*4) },
    { id:'m4', from:'me',    text:"I'm a final year CS student with projects in NLP and computer vision. I want to join a top ML team in 2 years.", time:new Date(Date.now()-3600000*3.8) },
    { id:'m5', from:'other', text:"That's a fantastic foundation! With your skills, I think you have a clear path. Let me share a roadmap I created for mentees in your position.", time:new Date(Date.now()-3600000*2) },
    { id:'m6', from:'me',    text:"That would be amazing! I really appreciate your time.", time:new Date(Date.now()-3600000*1.9) },
    { id:'m7', from:'other', text:"Let's schedule a session for next week. I can go deep on ML system design and give you honest feedback on your portfolio.", time:new Date(Date.now()-3600000*0.1) },
  ],
  '2': [
    { id:'m1', from:'other', text:'Great question on system design! Here are some resources to get you started.', time:new Date(Date.now()-5*3600000) },
  ],
  '3': [
    { id:'m1', from:'other', text:'Session confirmed Monday 3PM! Looking forward to our deep-dive on ML research careers.', time:new Date(Date.now()-24*3600000) },
  ],
};

function cn(...c){ return c.filter(Boolean).join(' '); }

export default function MessagesPage() {
  const { data:session, status } = useSession();
  const router = useRouter();
  const [active, setActive] = useState(CONVOS[0]);
  const [messages, setMessages] = useState(MSGS['1'] || []);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [showSidebar, setShowSidebar] = useState(true);
  const [searchQ, setSearchQ] = useState('');
  const bottomRef = useRef(null);
  const inputRef  = useRef(null);

  useEffect(()=>{ if (status==='unauthenticated') router.push('/auth/login'); },[status,router]);
  useEffect(()=>{ bottomRef.current?.scrollIntoView({behavior:'smooth'}); },[messages]);

  const selectConvo = (c) => {
    setActive(c);
    setMessages(MSGS[c.id] || []);
    setShowSidebar(false);
    inputRef.current?.focus();
  };

  const send = () => {
    if (!input.trim()) return;
    const msg = { id:`m${Date.now()}`, from:'me', text:input.trim(), time:new Date() };
    setMessages(m=>[...m,msg]);
    setInput('');
    // Simulate reply
    setTyping(true);
    setTimeout(()=>{
      setTyping(false);
      setMessages(m=>[...m,{ id:`r${Date.now()}`, from:'other', text:'Thanks for reaching out! I will get back to you shortly.', time:new Date() }]);
    }, 2200);
  };

  const filtered = CONVOS.filter(c => c.name.toLowerCase().includes(searchQ.toLowerCase()) || c.role.toLowerCase().includes(searchQ.toLowerCase()));
  if (status==='loading'||!session) return <div className="min-h-screen flex items-center justify-center" style={{background:'var(--color-bg)'}}><div className="h-8 w-8 rounded-full border-2 border-white/10 border-t-link-500 animate-spin"/></div>;

  return (
    <div className="min-h-screen" style={{background:'var(--color-bg)'}}>
      <div className="fixed inset-0 bg-grid opacity-20 pointer-events-none"/>
      <Navbar/>
      <main className="relative z-10 pt-16 h-screen flex flex-col">
        <div className="flex flex-1 overflow-hidden mx-auto w-full max-w-7xl px-4 py-4 gap-4">

          {/* Sidebar */}
          <motion.aside className={cn('flex-col w-full sm:w-80 flex-shrink-0 glass rounded-2xl overflow-hidden', showSidebar?'flex':'hidden sm:flex')}>
            <div className="p-4 border-b border-white/6">
              <h2 className="text-base font-bold text-white mb-3">Messages</h2>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-white/30 pointer-events-none"/>
                <input value={searchQ} onChange={e=>setSearchQ(e.target.value)} placeholder="Search conversations..." className="input pl-9 text-xs py-2"/>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto p-2">
              <p className="section-label px-2 mb-2">Pinned</p>
              {filtered.filter(c=>c.pinned).map(c=><ConvoItem key={c.id} c={c} active={active?.id===c.id} onClick={()=>selectConvo(c)}/>)}
              <p className="section-label px-2 mb-2 mt-3">All Messages</p>
              {filtered.filter(c=>!c.pinned).map(c=><ConvoItem key={c.id} c={c} active={active?.id===c.id} onClick={()=>selectConvo(c)}/>)}
            </div>
          </motion.aside>

          {/* Chat area */}
          <div className={cn('flex-1 flex flex-col glass rounded-2xl overflow-hidden', !showSidebar?'flex':'hidden sm:flex')}>
            {active ? (<>
              {/* Chat header */}
              <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/6 flex-shrink-0">
                <button onClick={()=>setShowSidebar(true)} className="sm:hidden h-8 w-8 flex items-center justify-center rounded-lg text-white/40 hover:text-white hover:bg-white/6">
                  <ChevronLeft className="h-4 w-4"/>
                </button>
                <div className="relative flex-shrink-0">
                  <div className="avatar h-9 w-9 text-sm">{active.init}</div>
                  {active.online && <span className="online-dot h-2.5 w-2.5 bg-neon-500"/>}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-white">{active.name}</p>
                  <p className="text-xs text-white/35">{active.online?'Active now':active.role}</p>
                </div>
                <div className="flex items-center gap-1">
                  {[Phone, Video, Star, MoreVertical].map((Icon,i)=>(
                    <button key={i} className="h-8 w-8 flex items-center justify-center rounded-lg text-white/30 hover:text-white hover:bg-white/6 transition-all">
                      <Icon className="h-4 w-4"/>
                    </button>
                  ))}
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
                {messages.map((msg,i)=>{
                  const isMe = msg.from==='me';
                  const showAvatar = !isMe && (i===0 || messages[i-1]?.from==='me');
                  return (
                    <motion.div key={msg.id} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} className={cn('flex gap-2', isMe && 'flex-row-reverse')}>
                      {!isMe && (
                        <div className={cn('flex-shrink-0 mt-auto', showAvatar?'visible':'invisible')}>
                          <div className="avatar h-7 w-7 text-[10px]">{active.init}</div>
                        </div>
                      )}
                      <div className={cn('max-w-[70%] flex flex-col', isMe && 'items-end')}>
                        <div className={cn('px-4 py-2.5 text-sm', isMe?'bubble-me text-white':'bubble-other text-white/85')}>
                          {msg.text}
                        </div>
                        <div className={cn('flex items-center gap-1 mt-1', isMe?'flex-row-reverse':'')}>
                          <span className="text-[10px] text-white/20">{formatMessageTime(msg.time)}</span>
                          {isMe && <CheckCheck className="h-3 w-3 text-neon-400"/>}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
                {typing && (
                  <motion.div initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} className="flex gap-2 items-end">
                    <div className="avatar h-7 w-7 text-[10px]">{active.init}</div>
                    <div className="bubble-other px-4 py-3 flex items-center gap-1">
                      <span className="typing-dot"/><span className="typing-dot"/><span className="typing-dot"/>
                    </div>
                  </motion.div>
                )}
                <div ref={bottomRef}/>
              </div>

              {/* Input */}
              <div className="px-4 py-3 border-t border-white/6 flex-shrink-0">
                <div className="flex items-end gap-2">
                  <div className="flex items-center gap-1">
                    {[Paperclip, ImgIcon, Smile].map((Icon,i)=>(
                      <button key={i} className="h-8 w-8 flex items-center justify-center rounded-lg text-white/25 hover:text-white/60 transition-colors">
                        <Icon className="h-4 w-4"/>
                      </button>
                    ))}
                  </div>
                  <div className="flex-1 relative">
                    <textarea
                      ref={inputRef}
                      value={input}
                      onChange={e=>setInput(e.target.value)}
                      onKeyDown={e=>{ if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();send();} }}
                      placeholder="Message..."
                      rows={1}
                      className="input resize-none py-2 pr-12 text-sm leading-relaxed max-h-32"
                      style={{overflowY:'auto'}}
                    />
                    <button onClick={send} disabled={!input.trim()}
                      className="absolute right-2 bottom-2 h-8 w-8 flex items-center justify-center rounded-lg transition-all"
                      style={{background:input.trim()?'rgba(108,99,255,0.8)':'rgba(255,255,255,0.06)'}}>
                      <Send className={cn('h-3.5 w-3.5', input.trim()?'text-white':'text-white/30')}/>
                    </button>
                  </div>
                </div>
              </div>
            </>) : (
              <div className="flex-1 flex items-center justify-center flex-col gap-3">
                <div className="h-14 w-14 rounded-2xl bg-white/5 flex items-center justify-center">
                  <MessageSquare className="h-6 w-6 text-white/20"/>
                </div>
                <p className="text-white/40 text-sm">Select a conversation to start messaging</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

function ConvoItem({ c, active, onClick }) {
  return (
    <button onClick={onClick} className={cn(
      'w-full flex items-center gap-3 px-3 py-3 text-left transition-all duration-200 rounded-xl mb-1',
      active ? 'bg-link-500/15 border border-link-500/20' : 'hover:bg-white/4 border border-transparent'
    )}>
      <div className="relative flex-shrink-0">
        <div className="avatar h-10 w-10 text-sm">{c.init}</div>
        {c.online && <span className="online-dot h-3 w-3 bg-neon-500"/>}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between">
          <span className={cn('text-sm font-semibold truncate', active?'text-white':'text-white/80')}>{c.name}</span>
          <span className="text-[10px] text-white/25 flex-shrink-0 ml-2">{formatRelativeTime(c.time)}</span>
        </div>
        <p className="text-xs text-white/35 truncate mt-0.5">{c.lastMsg}</p>
      </div>
      {c.unread>0 && <span className="h-5 w-5 rounded-full bg-link-500 text-[10px] font-bold text-white flex items-center justify-center flex-shrink-0">{c.unread}</span>}
    </button>
  );
}
