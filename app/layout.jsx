import './globals.css';
import Providers from './providers';

export const metadata = {
  title:       { default: 'LinkU — Alumni Network Reimagined', template: '%s | LinkU' },
  description: 'Connect with alumni, find mentors, and accelerate your career.',
  themeColor:  '#07070f',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='8' fill='%236C63FF'/><text x='50%25' y='62%25' text-anchor='middle' font-size='20' font-weight='bold' fill='white' font-family='sans-serif'>L</text></svg>" />
      </head>
      <body><Providers>{children}</Providers></body>
    </html>
  );
}
