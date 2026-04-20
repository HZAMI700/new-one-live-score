# LiveScore - Real-time Sports Scores

A fully functional, SEO-optimized, AdSense-ready live score website built with Next.js 14, Tailwind CSS, and Framer Motion. Zero cost to host and deploy.

## Features

- Real-time live scores for multiple sports (Football, Basketball, Tennis, Cricket)
- Mobile-first responsive design
- Beautiful dark theme with sporty aesthetic
- Animated score cards with Framer Motion
- Skeleton loading states
- Match detail pages with stats and events
- Auto-generated match previews
- SEO optimization (JSON-LD, Open Graph, sitemap)
- AdSense ready
- Upstash Redis caching
- Fallback scraper for redundancy

## Tech Stack

- **Frontend**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Cache**: Upstash Redis (Free Tier)
- **Hosting**: Vercel (Free Tier)

## Project Structure

```
live-score-adsense/
├── app/
│   ├── api/
│   │   ├── scores/
│   │   │   └── route.ts       # Main scores API with Redis cache
│   │   └── scraper/
│   │       └── route.ts       # Fallback scraper edge function
│   ├── match/[id]/
│   │   ├── page.tsx          # Match detail page
│   │   └── MatchDetailClient.tsx
│   ├── about/
│   │   └── page.tsx
│   ├── privacy/
│   │   └── page.tsx
│   ├── terms/
│   │   └── page.tsx
│   ├── contact/
│   │   └── page.tsx
│   ├── cookies/
│   │   └── page.tsx
│   ├── page.tsx              # Home/dashboard
│   ├── Dashboard.tsx        # Dashboard client component
│   ├── layout.tsx          # Root layout with nav
│   ├── globals.css         # Global styles
│   ├── sitemap.ts
│   └── robots.ts
├── components/
│   ├── MatchCard.tsx        # Animated match card
│   ├── SkeletonCard.tsx    # Loading skeleton
│   ├── BottomNav.tsx      # Mobile bottom nav
│   ├── SidebarNav.tsx    # Desktop sidebar
│   ├── SportFilter.tsx    # Sport filter pills
│   ├── AdSlot.tsx       # AdSense ad component
│   ├── CookieBanner.tsx   # Cookie consent
│   └── index.ts
├── lib/
│   ├── types.ts          # TypeScript types
│   ├── redis.ts         # Upstash Redis client
│   ├── api.ts          # Sports API client
│   └── matchPreview.ts  # Match preview generator
├── .env.example
├── package.json
├── next.config.js
├── tailwind.config.js
└── tsconfig.json
```

## Quick Start

### Prerequisites

1. Node.js 18+ installed
2. GitHub account
3. Vercel account (free)
4. Upstash Redis account (free)
5. Google AdSense account (optional)

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/live-score-adsense.git
cd live-score-adsense

# Install dependencies
npm install
```

### Environment Setup

```bash
# Copy the example environment file
cp .env.example .env.local
```

Edit `.env.local` with your credentials:

```env
# Upstash Redis (Free Tier)
# Get these from your Upstash console: https://console.upstash.com
UPSTASH_REDIS_REST_URL=https://your-redis-url.upstash.io
UPSTASH_REDIS_REST_TOKEN=your-redis-token

# SportsRC API (Primary Data Source)
# Get from https://www.sportsrc.org (Free tier available)
SPORTSRC_API_KEY=your-sportsrc-api-key
SPORTSRC_API_URL=https://api.sportsrc.org

# Google AdSense (Optional)
# Get from AdSense: https://www.google.com/adsense
NEXT_PUBLIC_ADSENSE_CLIENT_ID=ca-pub-xxxxxxxxxxxxxxxx

# Your site URL
NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app
```

### Local Development

```bash
# Start development server
npm run dev
```

Open http://localhost:3000 to view.

## Deployment

### 1. Push to GitHub

```bash
# Initialize git (if not already)
git init
git add .
git commit -m "Initial commit"

# Create repository on GitHub, then:
git remote add origin https://github.com/yourusername/live-score-adsense.git
git push -u origin main
```

### 2. Deploy to Vercel

1. Go to https://vercel.com
2. Click "Add New..." → Project
3. Import your GitHub repository
4. In "Environment Variables", add all variables from `.env.example`:
   - `UPSTASH_REDIS_REST_URL`
   - `UPSTASH_REDIS_REST_TOKEN`
   - `SPORTSRC_API_KEY`
   - `SPORTSRC_API_URL`
   - `NEXT_PUBLIC_ADSENSE_CLIENT_ID` (if available)
   - `NEXT_PUBLIC_SITE_URL`
5. Click "Deploy"

### 3. Configure Domain (Optional)

1. Go to Vercel Dashboard → Project → Settings → Domains
2. Add your custom domain
3. Update DNS records as instructed

## AdSense Setup

### Apply for AdSense

1. Go to https://www.google.com/adsense
2. Create an AdSense account
3. Submit your site for review
4. Wait for approval (typically 1-2 weeks)

### Ad Placement

The app includes ad slots in these positions:
- Below top navigation
- Between match cards (every 5 cards)
- Match detail page sidebar

Ad slots are automatically hidden if AdSense client ID is not configured.

### Tips for Approval

1. Complete all legal pages (about, privacy, terms, contact, cookies)
2. Add substantial content beyond scores
3. Ensure fast load times (we target 95+ PageSpeed)
4. No plagiarized content
5. Mobile-friendly design (we have this)
6. Clear navigation (we have this)

## Google Search Console

1. Go to https://search.google.com/search-console
2. Add your property
3. Verify ownership (DNS or HTML file)
4. Submit sitemap: `https://yourdomain.com/sitemap.xml`

## Performance

- LCP < 1.5s
- CLS = 0
- FID < 100ms
- PageSpeed Score 95+

## License

MIT License - feel free to use for any purpose.

## Support

- Report issues: https://github.com/yourusername/live-score-adsense/issues
- Contact: https://livescore.vercel.app/contact