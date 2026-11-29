import Seo from '@/components/Seo';
import { SITE } from '@/lib/site';

export default function Privacy() {
  return (
    <>
      <Seo title="Privacy Policy" description="Privacy policy for Rogers Tech Hub." path="/privacy" />
      <section className="section">
        <div className="container-content max-w-3xl prose-content">
          <h1 className="h1 mb-4">Privacy Policy</h1>
          <p className="text-fg-soft">Last updated: {new Date().toLocaleDateString()}</p>
          <div className="space-y-4 text-fg-soft mt-6">
            <h2 className="h3">1. Introduction</h2>
            <p>{SITE.name} ("we", "us") respects your privacy. This policy explains how we collect, use and protect your data when you use our website.</p>
            <h2 className="h3">2. Data we collect</h2>
            <p>We may collect your name, email, phone number, project details and any information you submit through forms. We also collect anonymous analytics data.</p>
            <h2 className="h3">3. How we use your data</h2>
            <p>We use your data to respond to inquiries, deliver services, improve our website and communicate with you about your projects.</p>
            <h2 className="h3">4. Data storage</h2>
            <p>Your data is stored securely using Supabase (PostgreSQL) with row-level security. We do not sell your data to third parties.</p>
            <h2 className="h3">5. Cookies</h2>
            <p>We use essential cookies and optional analytics cookies. You can manage your preferences in our cookie settings.</p>
            <h2 className="h3">6. Your rights</h2>
            <p>You may request access to, correction of, or deletion of your personal data by contacting us at {SITE.email}.</p>
            <h2 className="h3">7. Contact</h2>
            <p>For privacy questions, email {SITE.email}.</p>
          </div>
        </div>
      </section>
    </>
  );
}
