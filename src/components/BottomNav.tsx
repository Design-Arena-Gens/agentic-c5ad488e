"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';

const tabs = [
  { href: '/', label: 'Home' },
  { href: '/timer', label: 'Timer' },
  { href: '/log', label: 'Log' },
  { href: '/profile', label: 'Profile' },
];

export function BottomNav() {
  const pathname = usePathname();
  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md border-t border-neutral-800 bg-neutral-950/90 backdrop-blur supports-[backdrop-filter]:bg-neutral-950/60">
      <ul className="grid grid-cols-4">
        {tabs.map((t) => (
          <li key={t.href}>
            <Link href={t.href} className={clsx(
              'block text-center py-3 text-sm',
              pathname === t.href ? 'text-brand-400 font-medium' : 'text-neutral-400'
            )}>{t.label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
