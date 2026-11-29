import { Link } from 'react-router-dom';
import { Check, ArrowRight, Target, Eye, Heart, MapPin, Mail, MessageCircle } from 'lucide-react';
import Seo from '@/components/Seo';
import { SITE } from '@/lib/site';

const VALUES = [
  { icon: Target, title: 'Mission', desc: 'To help businesses, creators and organizations in Uganda and beyond succeed online with affordable, high-quality digital products.' },
  { icon: Eye, title: 'Vision', desc: 'To be a leading technology studio in Africa, known for craftsmanship, integrity and impact.' },
  { icon: Heart, title: 'Values', desc: 'Quality, honesty, accessibility and long-term partnerships over quick wins.' },
];

export default function About() {
  return (
    <>
      <Seo title="About" description="Learn about Rogers Tech Hub — a Uganda-based web studio building premium websites and web applications for clients worldwide." path="/about" />
      <section className="section">
        <div className="container-content grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="eyebrow">About us</span>
            <h1 className="h1 mt-2 mb-5">Building the web, one idea at a time.</h1>
            <p className="text-lg text-fg-soft mb-4">Rogers Tech Hub is a Uganda-based web design and development studio founded by Rogers, a full-stack developer passionate about turning ideas into powerful digital experiences.</p>
            <p className="text-fg-soft mb-6">We build modern, fast and professional websites and web applications for businesses, schools, organizations and creators — with a focus on quality, accessibility and performance.</p>
            <div className="flex flex-wrap gap-3">
              <Link to="/contact" className="btn-primary">Work with us <ArrowRight className="h-4 w-4" /></Link>
              <Link to="/portfolio" className="btn-outline">See our work</Link>
            </div>
          </div>
          <div className="card overflow-hidden">
            <img src="https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1200" alt="Team working" className="w-full h-full object-cover" loading="lazy" />
          </div>
        </div>
      </section>

      <section className="section bg-bg-soft">
        <div className="container-content grid md:grid-cols-3 gap-6">
          {VALUES.map(v => (
            <div key={v.title} className="card p-6">
              <div className="h-12 w-12 rounded-xl bg-accent-600/10 text-accent-600 grid place-items-center mb-4"><v.icon className="h-6 w-6" /></div>
              <h3 className="h3 mb-2">{v.title}</h3>
              <p className="text-sm text-fg-soft">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container-content grid lg:grid-cols-2 gap-12 items-center">
          <div className="card p-8">
            <img src="https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=600" alt="Rogers" className="h-24 w-24 rounded-full object-cover mb-4" />
            <h2 className="h2">Meet Rogers</h2>
            <p className="text-sm text-accent-600 font-semibold mt-1">Founder & Full-stack Developer</p>
            <p className="text-fg-soft mt-4">I'm a self-taught developer from Uganda who loves building clean, useful and beautiful web experiences. I started Rogers Tech Hub to help people and businesses in my community and around the world establish a strong online presence.</p>
            <p className="text-fg-soft mt-3">I work with React, TypeScript, Tailwind CSS and Supabase, and I care deeply about performance, accessibility and design that feels effortless.</p>
            <ul className="mt-5 grid gap-2 text-sm">
              {['Full-stack web development','UI/UX design','SEO & performance','E-commerce & payments','Supabase & PostgreSQL'].map(t => <li key={t} className="flex gap-2"><Check className="h-4 w-4 text-success-600 mt-0.5" /> <span className="text-fg-soft">{t}</span></li>)}
            </ul>
          </div>
          <div className="grid gap-4">
            <div className="card p-6">
              <h3 className="h3 mb-2">Get in touch</h3>
              <div className="grid gap-2 text-sm">
                <a href={`mailto:${SITE.email}`} className="inline-flex items-center gap-2 text-fg-soft hover:text-fg"><Mail className="h-4 w-4 text-accent-600" /> {SITE.email}</a>
                <a href={SITE.whatsappLink} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-fg-soft hover:text-fg"><MessageCircle className="h-4 w-4 text-success-600" /> {SITE.whatsapp}</a>
                <span className="inline-flex items-center gap-2 text-fg-soft"><MapPin className="h-4 w-4 text-accent-600" /> {SITE.location}</span>
              </div>
            </div>
            <div className="card p-6">
              <h3 className="h3 mb-2">What clients say</h3>
              <p className="text-sm text-fg-soft italic">"Professional, fast and easy to work with. Our new website brought us more inquiries in a month than the old one did in a year."</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
