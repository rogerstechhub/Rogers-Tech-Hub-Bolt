import Seo from '@/components/Seo';
import ProjectPlannerForm from '@/components/ProjectPlannerForm';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';

export default function ProjectPlanner() {
  return (
    <>
      <Seo title="Project Planner" description="Plan your project with Rogers Tech Hub. Tell us your needs, budget and timeline." path="/project-planner" />
      <section className="section">
        <div className="container-content max-w-5xl">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="eyebrow">Project planner</span>
            <h1 className="h1 mt-2 mb-4">Let's plan your project</h1>
            <p className="text-fg-soft">Share a few details and we'll get back to you within 24 hours with a tailored proposal and quote.</p>
          </div>
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="card p-6 self-start">
              <h2 className="h3 mb-4">What you get</h2>
              <ul className="grid gap-3 text-sm">
                {['Free consultation','Tailored proposal','Transparent quote','Timeline estimate','No obligation'].map(t => <li key={t} className="flex gap-2"><Check className="h-4 w-4 text-success-600 mt-0.5" /> <span className="text-fg-soft">{t}</span></li>)}
              </ul>
              <div className="mt-6 p-4 rounded-xl bg-bg-soft text-sm text-fg-soft">
                Prefer to talk first? <Link to="/contact" className="link">Contact us</Link> or message us on WhatsApp.
              </div>
            </div>
            <div className="lg:col-span-2"><ProjectPlannerForm /></div>
          </div>
        </div>
      </section>
    </>
  );
}
