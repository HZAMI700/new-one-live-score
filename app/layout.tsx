import type { Metadata } from 'next';
import Script from 'next/script';
import './globals.css';
import { BottomNav, SidebarNav, CookieBanner } from '@/components';

export const metadata: Metadata = {
  title: {
    default: 'LiveScore - Real-time Sports Scores',
    template: '%s | LiveScore',
  },
  description: 'Get real-time scores for football, basketball, tennis, cricket and more. Follow live matches, schedules, and results from major leagues worldwide.',
  keywords: ['live scores', 'football', 'basketball', 'tennis', 'cricket', 'sports', 'results', 'fixtures'],
  authors: [{ name: 'LiveScore Team' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://livescore.vercel.app',
    siteName: 'LiveScore',
    title: 'LiveScore - Real-time Sports Scores',
    description: 'Get real-time scores for football, basketball, tennis, cricket and more.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'LiveScore',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LiveScore - Real-time Sports Scores',
    description: 'Get real-time scores for football, basketball, tennis, cricket and more.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const adsenseClient = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;

  return (
    <html lang="en">
      <head>
        <link rel="canonical" href={process.env.NEXT_PUBLIC_SITE_URL || 'https://livescore.vercel.app'} />
      </head>
      <body className="min-h-screen bg-background">
        <div className="flex">
          <SidebarNav />
          <main className="flex-1 md:ml-56 pb-20 md:pb-0">
            {children}
          </main>
        </div>
        <BottomNav />
        <CookieBanner />
        {adsenseClient && (
          <Script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseClient}`}
            strategy="afterInteractive"
            crossOrigin="anonymous"
          />
        )}
      </body>
    </html>
  );
}