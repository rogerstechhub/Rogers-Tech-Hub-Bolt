import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';
import Seo from '@/components/Seo';

export default function NotFound() {
  return (
    <>
      <Seo title="Page Not Found" description="The page you are looking for could not be found." path="/404" />
      <section className="section min-h-[60vh] grid place-items-center">
        <div className="container-content text-center">
          <p className="text-7xl font-bold font-display text-accent-600">404</p>
          <h1 className="h2 mt-4 mb-3">Page not found</h1>
          <p className="text-fg-soft mb-6">The page you're looking for doesn't exist or has been moved.</p>
          <div className="flex justify-center gap-3">
            <Link to="/" className="btn-primary"><Home className="h-4 w-4" /> Go home</Link>
            <Link to="/contact" className="btn-outline"><ArrowLeft className="h-4 w-4" /> Contact us</Link>
          </div>
        </div>
      </section>
    </>
  );
}
