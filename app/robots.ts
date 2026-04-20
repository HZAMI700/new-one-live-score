import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.RobotsFile {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://livescore.vercel.app';
  
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}