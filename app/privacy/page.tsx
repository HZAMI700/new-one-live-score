import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'LiveScore Privacy Policy - How we collect, use, and protect your data.',
};

export default function PrivacyPage() {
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
        <h1 className="text-3xl font-bold text-text-primary mb-6">Privacy Policy</h1>
        
        <div className="space-y-6 text-text-secondary text-sm">
          <section className="bg-surface rounded-xl p-6 border border-border">
            <h2 className="text-lg font-semibold text-text-primary mb-3">Information We Collect</h2>
            <p className="mb-3">
              <strong>Automatically Collected Information:</strong> When you visit LiveScore, 
              we automatically collect certain information including your IP address, browser 
              type, operating system, and pages visited. This data helps us improve our service.
            </p>
            <p>
              <strong>Cookies:</strong> We use cookies to enhance your experience. Cookies are 
              small text files stored on your device. You can manage cookie preferences through 
              your browser settings.
            </p>
          </section>
          
          <section className="bg-surface rounded-xl p-6 border border-border">
            <h2 className="text-lg font-semibold text-text-primary mb-3">How We Use Your Information</h2>
            <ul className="space-y-2">
              <li>• To provide and maintain our services</li>
              <li>• To improve and personalize your experience</li>
              <li>• To analyze usage patterns and optimize performance</li>
              <li>• To serve relevant advertisements</li>
              <li>• To communicate important updates</li>
              <li>• To comply with legal obligations</li>
            </ul>
          </section>
          
          <section className="bg-surface rounded-xl p-6 border border-border">
            <h2 className="text-lg font-semibold text-text-primary mb-3">Advertising</h2>
            <p className="mb-3">
              We display advertisements through Google AdSense. These ad networks may 
              collect information about your visits to our site and other websites to 
              provide relevant ads. This practice helps fund our free service.
            </p>
            <p>
              You can opt out of personalized advertising by visiting 
              <a href="https://adssettings.google.com" className="text-accent-default ml-1" target="_blank" rel="noopener">
                Google Ad Settings
              </a>
            </p>
          </section>
          
          <section className="bg-surface rounded-xl p-6 border border-border">
            <h2 className="text-lg font-semibold text-text-primary mb-3">Data Sharing</h2>
            <p className="mb-3">
              We do not sell your personal information. We may share anonymized, aggregated 
              data with partners for analytics purposes. Third-party service providers 
              (hosting, caching, advertising) may access data only as needed to perform 
              their services.
            </p>
          </section>
          
          <section className="bg-surface rounded-xl p-6 border border-border">
            <h2 className="text-lg font-semibold text-text-primary mb-3">Data Security</h2>
            <p>
              We implement appropriate security measures to protect your data. However, no 
              method of transmission over the internet is 100% secure. We cannot guarantee 
              absolute security but we strive to protect your information.
            </p>
          </section>
          
          <section className="bg-surface rounded-xl p-6 border border-border">
            <h2 className="text-lg font-semibold text-text-primary mb-3">Your Rights</h2>
            <p>Under GDPR and similar regulations, you have the right to:</p>
            <ul className="space-y-2 mt-2">
              <li>• Access your personal data</li>
              <li>• Request correction of inaccurate data</li>
              <li>• Request deletion of your data</li>
              <li>• Object to processing of your data</li>
              <li>• Request data portability</li>
              <li>• Withdraw consent at any time</li>
            </ul>
          </section>
          
          <section className="bg-surface rounded-xl p-6 border border-border">
            <h2 className="text-lg font-semibold text-text-primary mb-3">Children&apos;s Privacy</h2>
            <p>
              Our service is not intended for children under 13. We do not knowingly 
              collect information from children under 13. If you believe we have 
              collected data from a child, contact us immediately.
            </p>
          </section>
          
          <section className="bg-surface rounded-xl p-6 border border-border">
            <h2 className="text-lg font-semibold text-text-primary mb-3">Changes to This Policy</h2>
            <p>
              We may update this policy periodically. We will notify you of significant 
              changes by posting the new policy on this page with an updated date.
            </p>
          </section>
          
          <div className="text-text-muted text-xs pt-4">
            <p>Last updated: April 2026</p>
            <p className="mt-2">Contact: privacy@livescore.vercel.app</p>
          </div>
        </div>
      </div>
    </div>
  );
}