'use client';
import { SessionProvider } from 'next-auth/react';
import { Toaster } from 'react-hot-toast';
export default function Providers({ children }) {
  return (
    <SessionProvider>
      {children}
      <Toaster position="bottom-right" toastOptions={{
        style: { background:'rgba(14,14,28,0.95)', color:'#fff', border:'1px solid rgba(108,99,255,0.2)', borderRadius:'12px', backdropFilter:'blur(20px)', fontSize:'14px', fontFamily:"'Plus Jakarta Sans',sans-serif" },
        success:{ iconTheme:{ primary:'#00F5A0', secondary:'#07070f' } },
        error:  { iconTheme:{ primary:'#FF4D7D', secondary:'#07070f' } },
      }} />
    </SessionProvider>
  );
}
