'use client';

import { useEffect, useRef } from 'react';

interface AdSlotProps {
  slotId: string;
  adClient: string;
}

declare global {
  interface Window {
    adsbygoogle: unknown[];
  }
}

export default function AdSlot({ slotId, adClient }: AdSlotProps) {
  const adRef = useRef<HTMLModElement>(null);

  useEffect(() => {
    if (!adClient || !slotId) return;
    if (!adRef.current) return;

    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (e) {
      console.error('AdSense error:', e);
    }
  }, [adClient, slotId]);

  if (!adClient || !slotId) {
    return (
      <div className="w-full h-[250px] bg-surfaceLight rounded-xl flex items-center justify-center">
        <span className="text-text-muted text-sm">Advertisement</span>
      </div>
    );
  }

  return (
    <ins
      ref={adRef}
      className="adsbygoogle"
      data-ad-client={adClient}
      data-ad-slot={slotId}
      data-ad-format="fluid"
      data-ad-layout-key="-gw-e+1e-6w-1p"
      style={{
        display: 'block',
        minHeight: '250px',
      }}
    />
  );
}
