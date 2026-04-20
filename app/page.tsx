import { Suspense } from 'react';
import type { Metadata } from 'next';
import Dashboard from './Dashboard';

export const metadata: Metadata = {
  title: 'LiveScore - Real-time Sports Scores',
  description: 'Get real-time scores for football, basketball, tennis, cricket and more. Follow live matches from major leagues worldwide.',
};

export const revalidate = 60;

export default function HomePage() {
  return (
    <Suspense fallback={<div className="p-4">Loading...</div>}>
      <Dashboard />
    </Suspense>
  );
}