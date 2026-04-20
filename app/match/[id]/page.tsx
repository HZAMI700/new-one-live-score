import { Suspense } from 'react';
import type { Metadata } from 'next';
import MatchDetailClient from './MatchDetailClient';

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  return {
    title: `Match Details - LiveScore`,
    description: `Detailed match information, statistics, and live updates.`,
  };
}

export default function MatchDetailPage({ params }: { params: { id: string } }) {
  return (
    <Suspense fallback={<div className="p-4">Loading match...</div>}>
      <MatchDetailClient matchId={params.id} />
    </Suspense>
  );
}