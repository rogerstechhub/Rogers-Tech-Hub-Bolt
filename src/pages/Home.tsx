import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Sparkles, Check, Users, Clock, Code2, Globe, Shield, Zap, Layers, Smartphone, TrendingUp, Lightbulb, BookOpen, Trophy } from 'lucide-react';
import Seo from '@/components/Seo';
import ServiceCard from '@/components/ServiceCard';
import Newsletter from '@/components/Newsletter';
import ReviewForm from '@/components/ReviewForm';
import { SERVICES } from '@/data/services';
import { PROJECTS } from '@/data/projects';
import { PRICING, PARTNERS, FAQS } from '@/data/content';
import { BLOG_POSTS, NEWS } from '@/data/blog';
import { SITE, whatsappText } from '@/lib/site';
import { formatMoney, formatDate } from '@/lib/utils';
import { useState } from 'react';

const COUNTERS = [
  { label: 'Projects delivered', value: 12, icon: Code2 },
  { label: 'Happy clients', value: 9, icon: Users },
  { label: 'Years experience', value: 3, icon: Clock },
  { label: 'Countries served', value: 2, icon: Globe },
];

const PROCESS = [
  { step: '01', title: 'Discovery', desc: 'We learn your goals, audience and requirements to shape the project.' },
  { step: '02', title: 'Design', desc: 'We craft a custom, on-brand design and review it with you.' },
  { step: '03', title: 'Develop', desc: 'We build a fast, secure, responsive site with clean code.' },
  { step: '04', title: 'Deliver', desc: 'We test, launch and hand over with support and documentation.' },
];

export default function Home() {
  const [currency, setCurrency] = useState<'USD' | 'UGX'>('USD');
  const featured = PROJECTS.filter(p => p.featured);
  const [faqOpen, setFaqOpen] = useState<number | null>(0);

  return (
    <>
      <Seo />
      {/* Hero */}
      <section className="relative overflow-hidden gradient-hero grid-bg">
        <div className="container-content py-20 sm:py-28 lg:py-32 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="badge bg-accent-600/10 text-accent-600 mb-5"><Sparkles className="h-3.5 w-3.5" /> Premium web studio · Uganda → Worldwide</span>
            <h1 className="h1 mb-5">Turning Ideas Into <span className="text-accent-600">Powerful Digital Experiences.</span></h1>
            <p className="text-lg text-fg-soft max-w-xl mb-8">Rogers Tech Hub designs and builds fast, modern, professional websites and web applications that help businesses and creators grow online.</p>
            <div className="flex flex-wrap gap-3">
              <Link to="/project-planner" className="btn-primary text-base px-6 py-3">Start a project <ArrowRight className="h-4 w-4" /></Link>
              <Link to="/portfolio" className="btn-outline text-base px-6 py-3">View our work</Link>
              <a href={whatsappText('Hello Rogers Tech Hub, I found your website and would like to chat.')} target="_blank" rel="noreferrer" className="btn-whatsapp text-base px-6 py-3">Chat on WhatsApp</a>
            </div>
            <div className="mt-8 flex items-center gap-3 text-sm text-fg-soft">
              <div className="flex">{[1,2,3,4,5].map(i => <Star key={i} className="h-4 w-4 fill-warning-400 text-warning-400" />)}</div>
              <span>Rated by clients across Uganda & beyond</span>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.1 }} className="relative">
            <div className="card overflow-hidden p-0 shadow-card">
              <div className="relative min-h-[340px] sm:min-h-[420px] overflow-hidden bg-gradient-to-br from-navy-950 via-navy-900 to-accent-900 p-6 sm:p-8">
                <div className="absolute inset-0 grid-bg opacity-30" />
                <div className="relative flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-white/80 text-xs"><span className="h-2 w-2 rounded-full bg-success-500" /> DIGITAL STUDIO · UGANDA</div>
                  <span className="badge bg-white/10 text-white border border-white/10">Available for projects</span>
                </div>
                <div className="relative mt-10 sm:mt-14">
                  <p className="text-accent-300 text-sm font-semibold tracking-widest uppercase">Your vision, online</p>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mt-3 max-w-md">Beautiful websites. Smart solutions. Real growth.</h2>
                  <p className="text-white/70 mt-4 max-w-sm text-sm">Designed for mobile, built for performance, and made to help your business stand out.</p>
                </div>
                <div className="relative grid grid-cols-2 gap-3 mt-8">
                  {[{icon:Layers,label:'Custom design'},{icon:Smartphone,label:'Mobile-first'},{icon:Shield,label:'Secure build'},{icon:TrendingUp,label:'Growth-ready'}].map(({icon:Icon,label})=><div key={label} className="rounded-xl border border-white/10 bg-white/5 backdrop-blur px-3 py-3 flex items-center gap-2 text-white text-sm"><Icon className="h-4 w-4 text-accent-300 shrink-0"/>{label}</div>)}
                </div>
              </div>
              <div className="p-4 flex flex-wrap items-center justify-between gap-3">
                <div><p className="text-sm font-semibold">Rogers Tech Hub</p><p className="text-xs text-fg-soft">Web design · Development · Digital solutions</p></div>
                <Link to="/portfolio" className="btn-primary text-sm">Explore our work <ArrowRight className="h-4 w-4"/></Link>
              </div>
            </div>
            <div className="absolute -top-4 -right-2 card px-3 py-2 text-xs font-medium animate-float">⚡ Performance-focused</div>
          </motion.div>
        </div>
      </section>

      {/* Counters */}
      <section className="container-content py-10 grid grid-cols-2 lg:grid-cols-4 gap-4">
        {COUNTERS.map(c => (
          <div key={c.label} className="card p-5 text-center">
            <c.icon className="h-6 w-6 text-accent-600 mx-auto mb-2" />
            <p className="text-2xl font-bold font-display">{c.value}+</p>
            <p className="text-xs text-fg-soft">{c.label}</p>
          </div>
        ))}
      </section>

      {/* Growth Lab */}
      <section className="section bg-bg-soft">
        <div className="container-content">
          <div className="grid lg:grid-cols-[1fr_1fr] gap-8 items-center">
            <div><span className="eyebrow">Explore · Learn · Build</span><h2 className="h2 mt-2">Your next big idea starts here.</h2><p className="text-fg-soft mt-3 max-w-xl">Try practical website launch checks, find a project starting point, explore developer learning paths and join our weekly builder challenge.</p><Link to="/growth-lab" className="btn-primary mt-6">Explore the Growth Lab <ArrowRight className="h-4 w-4" /></Link></div>
            <div className="grid sm:grid-cols-3 gap-4">{[{icon:Lightbulb,title:'Idea starter',desc:'Shape your next project'},{icon:BookOpen,title:'Tech Academy',desc:'Learn with trusted guides'},{icon:Trophy,title:'Builder challenge',desc:'Create and share your work'}].map(({icon:Icon,title,desc})=><div className="card p-5" key={title}><Icon className="h-6 w-6 text-accent-600 mb-3"/><h3 className="font-semibold">{title}</h3><p className="text-sm text-fg-soft mt-1">{desc}</p></div>)}</div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section">
        <div className="container-content">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="eyebrow">What we do</span>
            <h2 className="h2 mt-2">Services built to grow your business</h2>
            <p className="text-fg-soft mt-3">From landing pages to full web applications — everything you need to launch and scale online.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICES.slice(0, 6).map(s => <ServiceCard key={s.slug} service={s} currency={currency} />)}
          </div>
          <div className="text-center mt-8"><Link to="/services" className="btn-outline">View all services <ArrowRight className="h-4 w-4" /></Link></div>
        </div>
      </section>

      {/* Featured projects */}
      <section className="section bg-bg-soft">
        <div className="container-content">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <span className="eyebrow">Selected work</span>
              <h2 className="h2 mt-2">Featured projects</h2>
            </div>
            <Link to="/portfolio" className="btn-ghost">All projects <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {featured.map(p => (
              <Link key={p.slug} to={`/portfolio/${p.slug}`} className="card card-hover overflow-hidden group">
                <div className="aspect-video overflow-hidden">
                  <img src={p.image} alt={p.title} loading="lazy" className="h-full w-full object-cover group-hover:scale-105 transition duration-500" />
                </div>
                <div className="p-5">
                  <span className="badge bg-accent-600/10 text-accent-600 mb-2">{p.category}</span>
                  <h3 className="h3 mb-1">{p.title}</h3>
                  <p className="text-sm text-fg-soft">{p.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="section">
        <div className="container-content">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="eyebrow">Pricing</span>
            <h2 className="h2 mt-2">Simple, transparent packages</h2>
            <div className="inline-flex rounded-xl border border-border p-1 mt-5 bg-bg-soft">
              {(['USD','UGX'] as const).map(c => <button key={c} onClick={() => setCurrency(c)} className={currency === c ? 'px-4 py-1.5 rounded-lg bg-accent-600 text-white text-sm font-medium' : 'px-4 py-1.5 rounded-lg text-fg-soft text-sm font-medium'}>{c}</button>)}
            </div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {PRICING.map(pkg => (
              <div key={pkg.slug} className={pkg.popular ? 'card p-6 ring-2 ring-accent-500 relative' : 'card p-6'}>
                {pkg.popular && <span className="absolute -top-3 left-1/2 -translate-x-1/2 badge bg-accent-600 text-white">Popular</span>}
                <h3 className="h3">{pkg.name}</h3>
                <p className="text-3xl font-bold font-display mt-2">{pkg.period === 'quote' ? 'Custom' : formatMoney(currency === 'USD' ? pkg.priceUSD : pkg.priceUGX, currency)}</p>
                <p className="text-xs text-fg-soft mt-1">{pkg.description}</p>
                <ul className="mt-4 space-y-2 text-sm">
                  {pkg.features.map(f => <li key={f} className="flex gap-2"><Check className="h-4 w-4 text-success-600 mt-0.5 shrink-0" /> <span className="text-fg-soft">{f}</span></li>)}
                </ul>
                <Link to="/project-planner" className={pkg.popular ? 'btn-primary w-full mt-5' : 'btn-outline w-full mt-5'}>Get started</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section bg-navy-900 text-white">
        <div className="container-content">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="eyebrow text-accent-400">How we work</span>
            <h2 className="h2 mt-2 text-white">Our development process</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS.map(p => (
              <div key={p.step} className="rounded-2xl border border-white/10 p-6">
                <span className="text-3xl font-bold font-display text-accent-400">{p.step}</span>
                <h3 className="text-lg font-semibold mt-3">{p.title}</h3>
                <p className="text-sm text-navy-200 mt-1">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="section">
        <div className="container-content">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="eyebrow">Partners</span>
            <h2 className="h2 mt-2">Organizations we work with</h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {PARTNERS.map(p => (
              <div key={p.slug} className="card p-6">
                <div className="h-14 w-14 rounded-xl bg-accent-600/10 text-accent-600 grid place-items-center mb-3 font-display font-bold text-xl">{p.name.charAt(0)}</div>
                <h3 className="h3">{p.name}</h3>
                <p className="text-xs text-fg-soft mt-1">Created by {p.creator}</p>
                <p className="text-sm text-fg-soft mt-3">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog */}
      <section className="section bg-bg-soft">
        <div className="container-content">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div><span className="eyebrow">Latest articles</span><h2 className="h2 mt-2">From the blog</h2></div>
            <Link to="/blog" className="btn-ghost">All articles <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {BLOG_POSTS.map(post => (
              <Link key={post.slug} to={`/blog/${post.slug}`} className="card card-hover overflow-hidden group">
                <div className="aspect-video overflow-hidden"><img src={post.cover} alt={post.title} loading="lazy" className="h-full w-full object-cover group-hover:scale-105 transition duration-500" /></div>
                <div className="p-5">
                  <span className="badge bg-accent-600/10 text-accent-600 mb-2">{post.category}</span>
                  <h3 className="h3 mb-1">{post.title}</h3>
                  <p className="text-sm text-fg-soft">{post.excerpt}</p>
                  <p className="text-xs text-fg-soft mt-3">{formatDate(post.date)}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container-content max-w-3xl">
          <div className="text-center mb-10"><span className="eyebrow">FAQ</span><h2 className="h2 mt-2">Frequently asked questions</h2></div>
          <div className="grid gap-3">
            {FAQS.slice(0, 6).map((f, i) => (
              <div key={i} className="card p-5">
                <button type="button" onClick={() => setFaqOpen(faqOpen === i ? null : i)} aria-expanded={faqOpen === i} className="w-full text-left flex items-center justify-between gap-4 font-semibold">
                  {f.q}<span className="text-accent-600 text-xl transition-transform" style={{ transform: faqOpen === i ? 'rotate(45deg)' : 'rotate(0deg)' }}>+</span>
                </button>
                {faqOpen === i && <p className="text-sm text-fg-soft mt-3">{f.a}</p>}
              </div>
            ))}
          </div>
          <div className="text-center mt-8"><Link to="/faq" className="btn-outline">All FAQs</Link></div>
        </div>
      </section>

      {/* News */}
      <section className="section bg-bg-soft">
        <div className="container-content">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div><span className="eyebrow">News & updates</span><h2 className="h2 mt-2">What's new</h2></div>
            <Link to="/news" className="btn-ghost">All news <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {NEWS.map(n => (
              <div key={n.slug} className="card p-5">
                <p className="text-xs text-fg-soft">{formatDate(n.date)}</p>
                <h3 className="h3 mt-1">{n.title}</h3>
                <p className="text-sm text-fg-soft mt-2">{n.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews + newsletter */}
      <section className="section">
        <div className="container-content grid lg:grid-cols-2 gap-8 items-start">
          <div>
            <span className="eyebrow">Reviews</span>
            <h2 className="h2 mt-2 mb-5">Rate your experience</h2>
            <p className="text-fg-soft mb-5">We value your feedback. Leave a rating and review of Rogers Tech Hub.</p>
            <ReviewForm />
          </div>
          <div className="grid gap-6">
            <div className="card p-6">
              <div className="flex items-center gap-3 mb-3"><Globe className="h-6 w-6 text-accent-600" /><h3 className="h3">Why choose us</h3></div>
              <ul className="grid gap-2 text-sm">
                {[['Mobile-first, fast websites'],['Secure authentication & data'],['SEO and performance built in'],['PWA installable & offline-ready'],['Accessible and inclusive design'],['Ongoing support & maintenance']].map(([t]) => <li key={t} className="flex gap-2"><Check className="h-4 w-4 text-success-600 mt-0.5" /><span className="text-fg-soft">{t}</span></li>)}
              </ul>
            </div>
            <div className="card p-6">
              <div className="flex items-center gap-3 mb-3"><Shield className="h-6 w-6 text-accent-600" /><h3 className="h3">Secure by default</h3></div>
              <p className="text-sm text-fg-soft">Row-level security, server-side validation, input sanitization and protected admin access on every project that needs a backend.</p>
            </div>
            <Newsletter />
          </div>
        </div>
      </section>

      {/* Community channel */}
      <section className="container-content pb-8">
        <div className="card overflow-hidden border-0 bg-gradient-to-r from-success-700 to-success-600 p-6 sm:p-8 text-white shadow-card">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white/15">
                <Users className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-white/75">Join our community</p>
                <h2 className="mt-1 font-display text-2xl font-bold">Stay connected with Rogers Tech Hub</h2>
                <p className="mt-2 max-w-2xl text-sm text-white/85">Follow our official WhatsApp Channel for updates, new projects, digital tips and announcements.</p>
              </div>
            </div>
            <a href="https://whatsapp.com/channel/0029VbDrQge5K3zTpuNxju08" target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-success-700 transition hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-success-700">
              <Globe className="h-4 w-4" aria-hidden="true" /> Follow the channel
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container-content">
          <div className="rounded-3xl bg-gradient-to-br from-accent-600 to-navy-800 text-white p-8 sm:p-12 text-center shadow-card relative overflow-hidden">
            <div className="absolute inset-0 grid-bg opacity-20" />
            <div className="relative">
              <Zap className="h-10 w-10 mx-auto mb-4" />
              <h2 className="h2 text-white">Ready to turn your idea into reality?</h2>
              <p className="text-white/80 mt-3 max-w-xl mx-auto">Tell us about your project and get a free consultation and quote within 24 hours.</p>
              <div className="flex flex-wrap justify-center gap-3 mt-6">
                <Link to="/project-planner" className="btn bg-white text-navy-900 hover:bg-navy-50 px-6 py-3 text-base">Start a project <ArrowRight className="h-4 w-4" /></Link>
                <Link to="/contact" className="btn border border-white/40 text-white hover:bg-white/10 px-6 py-3 text-base">Contact us</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
