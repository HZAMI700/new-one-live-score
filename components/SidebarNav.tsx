'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { TabType } from '@/lib/types';

const tabs: { id: TabType; label: string; icon: string }[] = [
  { id: 'live', label: 'Live Scores', icon: '🔴' },
  { id: 'scheduled', label: 'Scheduled', icon: '📅' },
  { id: 'finished', label: 'Results', icon: '✅' },
];

export default function SidebarNav() {
  const pathname = usePathname();
  
  const isActive = (tab: TabType) => {
    if (tab === 'live' && (pathname === '/')) return true;
    return pathname.includes(tab);
  };

  return (
    <aside className="hidden md:flex flex-col w-56 bg-surface border-r border-border min-h-screen">
      <div className="p-4 border-b border-border">
        <h1 className="text-xl font-bold text-text-primary">LiveScore</h1>
        <p className="text-xs text-text-muted mt-1">Real-time scores</p>
      </div>
      
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {tabs.map((tab) => {
            const active = isActive(tab.id);
            return (
              <li key={tab.id}>
                <Link
                  href={tab.id === 'live' ? '/' : `/?status=${tab.id}`}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                    active
                      ? 'bg-accent-default/10 text-accent-default'
                      : 'text-text-secondary hover:bg-surfaceLight hover:text-text-primary'
                  }`}
                >
                  <span>{tab.icon}</span>
                  <span className="font-medium">{tab.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      
      <div className="p-4 border-t border-border space-y-2">
        <Link href="/about" className="block px-4 py-2 text-sm text-text-muted hover:text-text-primary">
          About Us
        </Link>
        <Link href="/contact" className="block px-4 py-2 text-sm text-text-muted hover:text-text-primary">
          Contact
        </Link>
        <Link href="/privacy" className="block px-4 py-2 text-sm text-text-muted hover:text-text-primary">
          Privacy Policy
        </Link>
      </div>
    </aside>
  );
}