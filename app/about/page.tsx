import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about LiveScore - your trusted source for real-time sports scores.',
};

export default function AboutPage() {
  return (
    <div className="min-h-screen pb-20">
      <header className="sticky top-0 bg-surface/95 backdrop-blur-sm border-b border-border z-40">
        <div className="p-4">
          <Link href="/" className="text-text-muted text-sm hover:text-text-primary">
            ← Back to scores
          </Link>
        </div>
      </header>
      
      <div className="p-4 max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-text-primary mb-6">About LiveScore</h1>
        
        <div className="space-y-6 text-text-secondary">
          <section className="bg-surface rounded-xl p-6 border border-border">
            <h2 className="text-xl font-semibold text-text-primary mb-3">Our Mission</h2>
            <p>
              LiveScore was built with a single mission: to provide sports fans with the fastest, 
              most reliable live score updates without interruption. We believe everyone 
              deserves free access to real-time sports data.
            </p>
          </section>
          
          <section className="bg-surface rounded-xl p-6 border border-border">
            <h2 className="text-xl font-semibold text-text-primary mb-3">What We Offer</h2>
            <ul className="space-y-2">
              <li>⚽ Real-time scores for major football leagues</li>
              <li>🏀 Live basketball scores from NBA and international leagues</li>
              <li>🎾 Tennis match updates from ATP/WTA tours</li>
              <li>🏏 Cricket scores from international and domestic matches</li>
              <li>📊 Detailed match statistics and analysis</li>
              <li>🤖 AI-powered match previews</li>
            </ul>
          </section>
          
          <section className="bg-surface rounded-xl p-6 border border-border">
            <h2 className="text-xl font-semibold text-text-primary mb-3">Data Sources</h2>
            <p className="mb-3">
              We obtain our data from reputable sports data providers who specialize in delivering 
              real-time sports information. Our primary data source is SportsRC, a leading 
              sports data platform used by major media outlets worldwide.
            </p>
            <p>
              In the rare event that our primary source is unavailable, we employ 
              automated fallback systems to ensure continuous service.
            </p>
          </section>
          
          <section className="bg-surface rounded-xl p-6 border border-border">
            <h2 className="text-xl font-semibold text-text-primary mb-3">Our Technology</h2>
            <p className="mb-3">
              LiveScore is built on modern web technologies designed for speed, reliability, 
              and scalability:
            </p>
            <ul className="space-y-2">
              <li>⚡ Next.js for lightning-fast page loads</li>
              <li>🎨 Tailwind CSS for beautiful, responsive design</li>
              <li>📡 Redis caching for instant data delivery</li>
              <li>☁️ Vercel Edge Network for global performance</li>
            </ul>
          </section>
          
          <section className="bg-surface rounded-xl p-6 border border-border">
            <h2 className="text-xl font-semibold text-text-primary mb-3">Why Free?</h2>
            <p>
              We believe sports data should be accessible to everyone. By using free-tier 
              infrastructure and optimizing our costs, we can provide this service at no 
              charge to our users. Our platform is supported through advertising, which allows 
              us to continue providing free access to live sports scores.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}