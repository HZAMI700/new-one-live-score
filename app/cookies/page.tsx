import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Cookie Policy',
  description: 'LiveScore Cookie Policy - How we use cookies and similar technologies.',
};

export default function CookiesPage() {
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
        <h1 className="text-3xl font-bold text-text-primary mb-6">Cookie Policy</h1>
        
        <div className="space-y-6 text-text-secondary text-sm">
          <section className="bg-surface rounded-xl p-6 border border-border">
            <h2 className="text-lg font-semibold text-text-primary mb-3">What Are Cookies</h2>
            <p>
              Cookies are small text files stored on your device when you visit websites. 
              They help remember your preferences and improve your experience. 
              LiveScore uses cookies to provide the best possible service.
            </p>
          </section>
          
          <section className="bg-surface rounded-xl p-6 border border-border">
            <h2 className="text-lg font-semibold text-text-primary mb-3">Types of Cookies We Use</h2>
            
            <div className="space-y-4 mt-4">
              <div>
                <h3 className="text-text-primary font-medium mb-1">Essential Cookies</h3>
                <p className="text-text-muted">
                  Required for the website to function. These include cookies for session 
                  management and remembering your cookie preferences. You cannot disable these.
                </p>
              </div>
              
              <div>
                <h3 className="text-text-primary font-medium mb-1">Analytics Cookies</h3>
                <p className="text-text-muted">
                  Help us understand how visitors use our site. We use this information to 
                  improve performance and user experience. These cookies collect 
                  anonymous data.
                </p>
              </div>
              
              <div>
                <h3 className="text-text-primary font-medium mb-1">Advertising Cookies</h3>
                <p className="text-text-muted">
                  Used by our advertising partners to serve relevant ads. These cookies track 
                  your browsing activity to show personalized content. You can opt out 
                  of these through your browser settings.
                </p>
              </div>
            </div>
          </section>
          
          <section className="bg-surface rounded-xl p-6 border border-border">
            <h2 className="text-lg font-semibold text-text-primary mb-3">Third-Party Cookies</h2>
            <p className="mb-3">
              Some cookies are set by third-party services we use:
            </p>
            <ul className="space-y-2">
              <li>• <strong>Google Analytics:</strong> For website analytics</li>
              <li>• <strong>Google AdSense:</strong> For advertising</li>
              <li>• <strong>Vercel:</strong> For hosting and analytics</li>
            </ul>
          </section>
          
          <section className="bg-surface rounded-xl p-6 border border-border">
            <h2 className="text-lg font-semibold text-text-primary mb-3">Managing Cookies</h2>
            <p className="mb-3">
              You can control or delete cookies through your browser settings:
            </p>
            <ul className="space-y-2">
              <li>• <strong>Chrome:</strong> Settings → Privacy → Cookies</li>
              <li>• <strong>Firefox:</strong> Options → Privacy → Cookies</li>
              <li>• <strong>Safari:</strong> Preferences → Privacy → Cookies</li>
              <li>• <strong>Edge:</strong> Settings → Cookies and site permissions</li>
            </ul>
            <p className="mt-4 text-text-muted">
              Note: Disabling cookies may affect site functionality.
            </p>
          </section>
          
          <section className="bg-surface rounded-xl p-6 border border-border">
            <h2 className="text-lg font-semibold text-text-primary mb-3">Cookie Consent</h2>
            <p>
              When you first visit LiveScore, you&apos;ll see a banner explaining our use of 
              cookies. By continuing to use the site, you consent to our use of cookies 
              as described in this policy.
            </p>
          </section>
          
          <section className="bg-surface rounded-xl p-6 border border-border">
            <h2 className="text-lg font-semibold text-text-primary mb-3">Updates to This Policy</h2>
            <p>
              We may update this cookie policy periodically. Any changes will be posted on this page. 
              We encourage you to review this policy regularly.
            </p>
          </section>
          
          <div className="text-text-muted text-xs pt-4">
            <p>Last updated: April 2026</p>
          </div>
        </div>
      </div>
    </div>
  );
}