import type { Metadata } from 'next';
import './globals.css';
import { BottomNav } from '../components/BottomNav';

export const metadata: Metadata = {
  title: 'FitTrack - Mobile Fitness PWA',
  description: 'Track workouts, timers, and progress on mobile.',
  manifest: '/manifest.webmanifest',
  themeColor: '#1a8cff',
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
    userScalable: false,
    viewportFit: 'cover',
  },
  icons: [{ rel: 'icon', url: '/favicon.svg' }],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full bg-black text-white">
      <body className="h-full antialiased selection:bg-brand-400/30 selection:text-white">
        <div className="mx-auto max-w-md min-h-screen flex flex-col bg-neutral-950 border-x border-neutral-900">
          <main className="flex-1 pb-20">{children}</main>
          <BottomNav />
        </div>
        <script dangerouslySetInnerHTML={{ __html: `
          if ('serviceWorker' in navigator) {
            window.addEventListener('load', function() {
              navigator.serviceWorker.register('/sw.js').catch(()=>{});
            });
          }
        `}} />
      </body>
    </html>
  );
}
