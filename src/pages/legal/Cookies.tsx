import Seo from '@/components/Seo';
import { SITE } from '@/lib/site';

export default function Cookies() {
  return (
    <>
      <Seo title="Cookie Policy" description="Cookie policy for Rogers Tech Hub." path="/cookies" />
      <section className="section">
        <div className="container-content max-w-3xl prose-content">
          <h1 className="h1 mb-4">Cookie Policy</h1>
          <p className="text-fg-soft">Last updated: {new Date().toLocaleDateString()}</p>
          <div className="space-y-4 text-fg-soft mt-6">
            <h2 className="h3">1. What are cookies</h2>
            <p>Cookies are small text files stored on your device when you visit a website. They help the site remember your preferences and improve your experience.</p>
            <h2 className="h3">2. Cookies we use</h2>
            <p>We use essential cookies for authentication and session management, preference cookies for theme settings, and optional analytics cookies to understand site usage.</p>
            <h2 className="h3">3. Managing cookies</h2>
            <p>You can control cookies through your browser settings. Disabling essential cookies may affect site functionality such as login.</p>
            <h2 className="h3">4. Third-party services</h2>
            <p>We may use third-party services such as analytics and chat tools that set their own cookies. These are governed by their respective privacy policies.</p>
            <h2 className="h3">5. Contact</h2>
            <p>For cookie-related questions, email {SITE.email}.</p>
          </div>
        </div>
      </section>
    </>
  );
}
