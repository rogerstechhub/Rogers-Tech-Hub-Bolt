import { Link } from 'react-router-dom';
import { Users, BookOpen, Calendar, MessageSquare, Code2, Rocket, ArrowRight } from 'lucide-react';
import Seo from '@/components/Seo';

const RESOURCES = [
  { icon: Code2, title: 'Learning paths', desc: 'Structured paths for web development, from HTML to full-stack.' },
  { icon: BookOpen, title: 'Resources', desc: 'Free guides, code snippets and tool recommendations.' },
  { icon: Calendar, title: 'Events', desc: 'Community meetups, coding challenges and workshops.' },
  { icon: MessageSquare, title: 'Discussions', desc: 'Ask questions, share progress and get feedback from peers.' },
];

const GUIDELINES = [
  'Be respectful and inclusive.',
  'No spam or self-promotion without value.',
  'Help others when you can.',
  'Share your work and celebrate progress.',
  'Keep discussions on-topic and constructive.',
];

export default function Community() {
  return (
    <>
      <Seo title="Community" description="Join the Rogers Tech Hub community for programmers, learners and creators." path="/community" />
      <section className="section">
        <div className="container-content">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="eyebrow">Community</span>
            <h1 className="h1 mt-2 mb-4">A place for builders</h1>
            <p className="text-fg-soft">Connect with programmers, learners and creators. Share resources, join events and grow together.</p>
            <Link to="/register" className="btn-primary mt-6">Join the community <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
            {RESOURCES.map(r => (
              <div key={r.title} className="card p-6">
                <div className="h-12 w-12 rounded-xl bg-accent-600/10 text-accent-600 grid place-items-center mb-4"><r.icon className="h-6 w-6" /></div>
                <h3 className="h3 mb-2">{r.title}</h3>
                <p className="text-sm text-fg-soft">{r.desc}</p>
              </div>
            ))}
          </div>
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="card p-6">
              <div className="flex items-center gap-2 mb-4"><Users className="h-5 w-5 text-accent-600" /><h2 className="h3">Membership benefits</h2></div>
              <ul className="grid gap-2 text-sm">
                {['Access to exclusive resources','Early event invitations','Member-only discussions','Project feedback and reviews','Portfolio showcase'].map(b => <li key={b} className="flex gap-2"><span className="text-accent-600">•</span> <span className="text-fg-soft">{b}</span></li>)}
              </ul>
            </div>
            <div className="card p-6">
              <div className="flex items-center gap-2 mb-4"><Rocket className="h-5 w-5 text-accent-600" /><h2 className="h3">Community guidelines</h2></div>
              <ul className="grid gap-2 text-sm">
                {GUIDELINES.map(g => <li key={g} className="flex gap-2"><span className="text-accent-600">•</span> <span className="text-fg-soft">{g}</span></li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
