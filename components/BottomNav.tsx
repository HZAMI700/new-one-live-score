'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { TabType } from '@/lib/types';

const tabs: { id: TabType; label: string; icon: string }[] = [
  { id: 'live', label: 'Live', icon: '🔴' },
  { id: 'scheduled', label: 'Scheduled', icon: '📅' },
  { id: 'finished', label: 'Finished', icon: '✅' },
];

export default function BottomNav() {
  const pathname = usePathname();
  
  const isActive = (tab: TabType) => {
    if (tab === 'live' && (pathname === '/' || pathname === '?status=live')) return true;
    return pathname.includes(tab);
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-surface border-t border-border md:hidden z-50">
      <div className="flex items-center justify-around h-16 px-4 max-w-lg mx-auto">
        {tabs.map((tab) => {
          const active = isActive(tab.id);
          return (
            <Link
              key={tab.id}
              href={tab.id === 'live' ? '/' : `/?status=${tab.id}`}
              className={`flex flex-col items-center justify-center gap-1 py-2 px-4 rounded-lg transition-colors ${
                active
                  ? 'text-accent-default'
                  : 'text-text-muted hover:text-text-secondary'
              }`}
            >
              <span className="text-lg">{tab.icon}</span>
              <span className="text-xs font-medium">{tab.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}