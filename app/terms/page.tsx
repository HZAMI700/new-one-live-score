import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'LiveScore Terms of Service - Rules and conditions for using our service.',
};

export default function TermsPage() {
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
        <h1 className="text-3xl font-bold text-text-primary mb-6">Terms of Service</h1>
        
        <div className="space-y-6 text-text-secondary text-sm">
          <section className="bg-surface rounded-xl p-6 border border-border">
            <h2 className="text-lg font-semibold text-text-primary mb-3">Acceptance of Terms</h2>
            <p>
              By accessing and using LiveScore, you accept and agree to be bound by the 
              terms and provisions of this agreement. If you do not agree to these 
              terms, please do not use our service.
            </p>
          </section>
          
          <section className="bg-surface rounded-xl p-6 border border-border">
            <h2 className="text-lg font-semibold text-text-primary mb-3">Use License</h2>
            <p className="mb-3">
              Permission is granted to temporarily use LiveScore for personal, 
              non-commercial use only. This is the grant of a license, not a 
              transfer of title.
            </p>
            <p>
              You may not: modify or copy the materials, use the materials for 
              any commercial purpose, transfer the materials to another person, 
              or attempt to reverse engineer the software.
            </p>
          </section>
          
          <section className="bg-surface rounded-xl p-6 border border-border">
            <h2 className="text-lg font-semibold text-text-primary mb-3">Disclaimer</h2>
            <p className="mb-3">
              The materials on LiveScore are provided &quot;as is&quot;. We make no 
              warranties, expressed or implied, regarding the accuracy, reliability, 
              or completeness of the information.
            </p>
            <p>
              We do not warrant that our service will be uninterrupted or error-free. 
              Score data may sometimes be delayed or inaccurate due to various factors 
              beyond our control.
            </p>
          </section>
          
          <section className="bg-surface rounded-xl p-6 border border-border">
            <h2 className="text-lg font-semibold text-text-primary mb-3">Data Accuracy</h2>
            <p className="mb-3">
              While we strive to provide accurate, real-time score updates, we 
              cannot guarantee 100% accuracy. Match data is sourced from third-party 
              providers and may occasionally contain errors or delays.
            </p>
            <p>
              Always verify important match information through official sources 
              such as league websites or broadcasters.
            </p>
          </section>
          
          <section className="bg-surface rounded-xl p-6 border border-border">
            <h2 className="text-lg font-semibold text-text-primary mb-3">Limitation of Liability</h2>
            <p>
              In no event shall LiveScore be liable for any damages arising out of 
              the use or inability to use the materials on our website, even if we have 
              been notified of the possibility of such damages.
            </p>
          </section>
          
          <section className="bg-surface rounded-xl p-6 border border-border">
            <h2 className="text-lg font-semibold text-text-primary mb-3">User Conduct</h2>
            <p>When using our service, you agree not to:</p>
            <ul className="space-y-2 mt-2">
              <li>• Use the service for any illegal purpose</li>
              <li>• Attempt to gain unauthorized access to our systems</li>
              <li>• Interfere with the proper working of the service</li>
              <li>• Copy, modify, or distribute any content without permission</li>
              <li>• Use automated tools to access our data without authorization</li>
            </ul>
          </section>
          
          <section className="bg-surface rounded-xl p-6 border border-border">
            <h2 className="text-lg font-semibold text-text-primary mb-3">Intellectual Property</h2>
            <p className="mb-3">
              All content on LiveScore, including logos, design, and score data, is 
              owned by us or our licensors. All rights reserved.
            </p>
            <p>
              Team names, logos, and league information are the property of their respective 
              owners and are used for identification purposes only.
            </p>
          </section>
          
          <section className="bg-surface rounded-xl p-6 border border-border">
            <h2 className="text-lg font-semibold text-text-primary mb-3">Third-Party Links</h2>
            <p>
              Our website may contain links to third-party websites. We are not responsible 
              for the content or practices of these websites. We encourage you to review 
              their terms and privacy policies.
            </p>
          </section>
          
          <section className="bg-surface rounded-xl p-6 border border-border">
            <h2 className="text-lg font-semibold text-text-primary mb-3">Changes to Terms</h2>
            <p>
              We may modify these terms at any time. Your continued use of LiveScore 
              after changes constitutes acceptance of the new terms.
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