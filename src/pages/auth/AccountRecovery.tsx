import { Link } from 'react-router-dom';
import { LifeBuoy, Mail, MessageCircle } from 'lucide-react';
import Seo from '@/components/Seo';
import { SITE, whatsappText } from '@/lib/site';

export default function AccountRecovery() {
  return (
    <>
      <Seo title="Account Recovery" description="Recover access to your Rogers Tech Hub account." path="/account-recovery" />
      <section className="section min-h-[70vh] grid place-items-center">
        <div className="container-content max-w-md">
          <div className="card p-8 text-center">
            <div className="h-12 w-12 rounded-xl bg-accent-600 text-white grid place-items-center mx-auto mb-4"><LifeBuoy className="h-6 w-6" /></div>
            <h1 className="h2 mb-3">Account recovery</h1>
            <p className="text-fg-soft mb-6">Can't access your account? Try the options below to recover it.</p>
            <div className="grid gap-3">
              <Link to="/forgot-password" className="btn-primary">Reset via email link</Link>
              <a href={`mailto:${SITE.email}?subject=Account Recovery`} className="btn-outline"><Mail className="h-4 w-4" /> Email support</a>
              <a href={whatsappText('I need help recovering my account.')} target="_blank" rel="noreferrer" className="btn-whatsapp"><MessageCircle className="h-4 w-4" /> WhatsApp support</a>
            </div>
            <p className="text-xs text-fg-soft mt-6">For security, we may ask you to verify your identity before restoring access.</p>
          </div>
        </div>
      </section>
    </>
  );
}
