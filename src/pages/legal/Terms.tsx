import Seo from '@/components/Seo';
import { SITE } from '@/lib/site';

export default function Terms() {
  return (
    <>
      <Seo title="Terms of Service" description="Terms of service for Rogers Tech Hub." path="/terms" />
      <section className="section">
        <div className="container-content max-w-3xl prose-content">
          <h1 className="h1 mb-4">Terms of Service</h1>
          <p className="text-fg-soft">Last updated: {new Date().toLocaleDateString()}</p>
          <div className="space-y-4 text-fg-soft mt-6">
            <h2 className="h3">1. Acceptance</h2>
            <p>By using {SITE.name}, you agree to these terms. If you do not agree, please do not use the site.</p>
            <h2 className="h3">2. Services</h2>
            <p>We offer web design, development and digital consulting services. Specific deliverables and timelines are defined in individual project agreements.</p>
            <h2 className="h3">3. Payments</h2>
            <p>Project pricing is agreed before work begins. Deposits may be required. Final payment is due upon delivery unless otherwise agreed.</p>
            <h2 className="h3">4. Client responsibilities</h2>
            <p>Clients agree to provide accurate information, content and feedback in a timely manner to avoid project delays.</p>
            <h2 className="h3">5. Intellectual property</h2>
            <p>Upon full payment, ownership of the final deliverables transfers to the client. We retain the right to showcase completed work in our portfolio.</p>
            <h2 className="h3">6. Limitation of liability</h2>
            <p>We are not liable for indirect or consequential damages arising from the use of our services.</p>
            <h2 className="h3">7. Contact</h2>
            <p>For questions about these terms, email {SITE.email}.</p>
          </div>
        </div>
      </section>
    </>
  );
}
