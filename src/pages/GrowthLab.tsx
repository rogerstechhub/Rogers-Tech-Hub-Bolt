import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, ExternalLink, Lightbulb, Share2, Sparkles, Trophy, Users, Zap } from 'lucide-react';
import Seo from '@/components/Seo';

const CHECKS = [
  'My website explains what I offer within five seconds.',
  'It works comfortably on a mobile phone.',
  'Every important button and link works.',
  'My contact details and social links are correct.',
  'Pages load quickly on a mobile connection.',
  'The website has a clear page title and description.',
  'Images have useful alternative text.',
  'Forms explain what happens after submission.',
  'The site uses HTTPS and protects private information.',
  'I have a clear next step for visitors.',
];
const PATHS = [
  { level: 'Beginner', title: 'Web foundations', detail: 'Learn HTML, CSS, responsive layouts and accessible interfaces.', steps: 'HTML → CSS → responsive design', href: 'https://developer.mozilla.org/en-US/docs/Learn' },
  { level: 'Intermediate', title: 'Modern frontend', detail: 'Build interactive interfaces with JavaScript, React and TypeScript.', steps: 'JavaScript → React → TypeScript', href: 'https://react.dev/learn' },
  { level: 'Advanced', title: 'Full-stack development', detail: 'Explore APIs, databases, authentication, deployment and security.', steps: 'APIs → SQL → auth → deployment', href: 'https://supabase.com/docs' },
];
const IDEAS: Record<string, string[]> = {
  business: ['A mobile-first booking and appointment website', 'A product catalogue with WhatsApp enquiries', 'A customer portal with order tracking'],
  education: ['A bite-sized learning platform with progress tracking', 'A school updates and parent communication portal', 'A quiz and revision app for mobile learners'],
  community: ['A local events and volunteer discovery platform', 'A community directory with verified member profiles', 'A skills exchange and mentorship hub'],
  creator: ['A creator portfolio with a media kit', 'A digital downloads storefront', 'A newsletter and membership website'],
};

export default function GrowthLab() {
  const [checked, setChecked] = useState<string[]>([]);
  const [category, setCategory] = useState('business');
  const [generated, setGenerated] = useState(false);
  const [notice, setNotice] = useState('');
  const score = Math.round((checked.length / CHECKS.length) * 100);
  const idea = useMemo(() => IDEAS[category][(checked.length + category.length) % IDEAS[category].length], [category, checked.length]);

  async function share(text: string) {
    try {
      if (navigator.share) await navigator.share({ title: 'Rogers Tech Hub Growth Lab', text, url: window.location.href });
      else if (navigator.clipboard) { await navigator.clipboard.writeText(text + ' ' + window.location.href); setNotice('Share message copied. Send it to a friend!'); }
      else setNotice('Copy this page address from your browser to share it.');
    } catch { setNotice('Sharing was cancelled. You can still copy the page address from your browser.'); }
  }

  return (
    <>
      <Seo title="Growth Lab — Free Tools & Learning" description="Explore practical website launch checks, project idea prompts, developer learning paths and community challenges at Rogers Tech Hub." path="/growth-lab" />
      <section className="relative overflow-hidden gradient-hero grid-bg">
        <div className="container-content py-16 sm:py-24">
          <span className="badge bg-accent-600/10 text-accent-600 mb-5"><Sparkles className="h-3.5 w-3.5" /> Free tools · Learning · Community</span>
          <div className="max-w-3xl">
            <h1 className="h1">Build something <span className="text-accent-600">remarkable.</span></h1>
            <p className="text-lg text-fg-soft mt-5 max-w-2xl">A practical launchpad for founders, creators and developers. Check your website readiness, shape your next idea, learn new skills and share what you build.</p>
            <div className="flex flex-wrap gap-3 mt-8"><a href="#website-check" className="btn-primary">Check my website <ArrowRight className="h-4 w-4" /></a><a href="#learning" className="btn-outline">Explore learning paths</a></div>
          </div>
          <div className="grid sm:grid-cols-3 gap-4 mt-12">
            {[{icon:Zap,title:'Practical tools',desc:'Simple checks you can use right away.'},{icon:BookOpen,title:'Learn by building',desc:'Curated paths from trusted documentation.'},{icon:Users,title:'Grow together',desc:'Challenges and community connections.'}].map(({icon:Icon,title,desc})=><div className="card p-5" key={title}><Icon className="h-6 w-6 text-accent-600 mb-3"/><h2 className="font-semibold">{title}</h2><p className="text-sm text-fg-soft mt-1">{desc}</p></div>)}
          </div>
        </div>
      </section>
      <section id="website-check" className="section">
        <div className="container-content grid lg:grid-cols-[1.1fr_.9fr] gap-8 items-start">
          <div><span className="eyebrow">Free website tool</span><h2 className="h2 mt-2">Website launch readiness check</h2><p className="text-fg-soft mt-3">Tick each item you have verified. This is a self-assessment checklist, not an automated security or performance scan.</p>
            <div className="card p-5 sm:p-7 mt-6 grid gap-3">
              {CHECKS.map((item,index)=><label key={item} className="flex items-start gap-3 text-sm cursor-pointer"><input type="checkbox" checked={checked.includes(item)} onChange={e=>setChecked(old=>e.target.checked?[...old,item]:old.filter(x=>x!==item))} className="mt-0.5 h-4 w-4 accent-blue-600"/><span className={checked.includes(item)?'text-fg':'text-fg-soft'}>{String(index+1).padStart(2,'0')}. {item}</span></label>)}
            </div>
          </div>
          <aside className="card p-6 lg:sticky lg:top-24"><span className="eyebrow">Your progress</span><div className="flex items-end gap-2 mt-3"><span className="font-display text-5xl font-bold">{score}%</span><span className="text-sm text-fg-soft mb-2">completed</span></div><div className="h-3 rounded-full bg-bg-soft overflow-hidden mt-4"><div className="h-full rounded-full bg-accent-600 transition-all" style={{width:score+'%'}}/></div><p className="text-sm text-fg-soft mt-4">{checked.length} of {CHECKS.length} launch checks completed.</p><button type="button" className="btn-outline w-full mt-5" onClick={()=>share('My website launch readiness checklist is '+score+'% complete. Check your own website with Rogers Tech Hub!')}><Share2 className="h-4 w-4"/> Share my progress</button><button type="button" className="btn-ghost w-full mt-2" onClick={()=>setChecked([])}>Reset checklist</button></aside>
        </div>
      </section>
      <section className="section bg-bg-soft">
        <div className="container-content"><div className="max-w-2xl mx-auto text-center mb-10"><span className="eyebrow">Project idea starter</span><h2 className="h2 mt-2">Turn a thought into a starting point</h2><p className="text-fg-soft mt-3">Choose what you are building and get a practical project direction to explore.</p></div>
          <div className="card max-w-3xl mx-auto p-6 sm:p-8"><label htmlFor="idea-category" className="label">I want to build something for…</label><select id="idea-category" value={category} onChange={e=>{setCategory(e.target.value);setGenerated(false)}} className="input"><option value="business">A business</option><option value="education">Education</option><option value="community">A community</option><option value="creator">A creator brand</option></select><button type="button" className="btn-primary mt-4" onClick={()=>setGenerated(true)}><Lightbulb className="h-4 w-4"/> Generate an idea</button>
            {generated&&<div className="rounded-2xl bg-accent-600/5 border border-accent-600/20 p-5 mt-5"><span className="badge bg-accent-600/10 text-accent-600">Project starter</span><h3 className="h3 mt-3">{idea}</h3><p className="text-sm text-fg-soft mt-2">Start with the problem, the people you want to help and the smallest useful first version. This idea starter runs locally and does not send your information to an AI service.</p><div className="flex flex-wrap gap-3 mt-4"><Link to="/project-planner" className="btn-primary">Plan this project <ArrowRight className="h-4 w-4"/></Link><button className="btn-outline" type="button" onClick={()=>share('My next project idea: '+idea+'. What would you build?')}>Share idea <Share2 className="h-4 w-4"/></button></div></div>}
          </div>
        </div>
      </section>
      <section id="learning" className="section"><div className="container-content"><div className="flex flex-wrap items-end justify-between gap-4 mb-9"><div><span className="eyebrow">Rogers Tech Academy</span><h2 className="h2 mt-2">Learn through trusted resources</h2><p className="text-fg-soft mt-2">Curated starting points for every stage of your developer journey.</p></div><Link to="/blog" className="btn-outline">Read our articles <ArrowRight className="h-4 w-4"/></Link></div>
          <div className="grid md:grid-cols-3 gap-5">{PATHS.map(path=><article key={path.title} className="card p-6 flex flex-col"><span className="badge bg-accent-600/10 text-accent-600 w-fit">{path.level}</span><h3 className="h3 mt-4">{path.title}</h3><p className="text-sm text-fg-soft mt-2 flex-1">{path.detail}</p><p className="text-xs text-fg-soft mt-4">{path.steps}</p><a href={path.href} target="_blank" rel="noreferrer" className="btn-outline mt-5">Start learning <ExternalLink className="h-4 w-4"/></a></article>)}</div>
        </div></section>
      <section className="section bg-navy-900 text-white"><div className="container-content grid lg:grid-cols-2 gap-8 items-center"><div><span className="eyebrow text-accent-300">Community challenge</span><h2 className="h2 text-white mt-2">Ship one small thing this week.</h2><p className="text-white/70 mt-3">Build a personal landing page, improve one mobile layout, or publish a useful code snippet. Share what you learned and encourage another builder.</p><div className="flex flex-wrap gap-3 mt-6"><Link to="/community" className="btn bg-white text-navy-900 hover:bg-slate-100">Join the community <ArrowRight className="h-4 w-4"/></Link><Link to="/register" className="btn border border-white/30 text-white hover:bg-white/10">Create a member account</Link></div></div><div className="rounded-2xl border border-white/10 bg-white/5 p-6"><Trophy className="h-9 w-9 text-accent-300"/><h3 className="h3 text-white mt-4">The weekly builder challenge</h3><p className="text-sm text-white/70 mt-2">1. Pick a small problem. 2. Build a useful solution. 3. Share a screenshot or demo. 4. Tell the community what you learned.</p><button type="button" onClick={()=>share('I am taking the Rogers Tech Hub weekly builder challenge: ship one small thing this week. Join me!')} className="btn bg-accent-600 text-white hover:bg-accent-700 mt-5"><Share2 className="h-4 w-4"/> Invite a friend</button></div></div></section>
      <section className="section"><div className="container-content"><div className="card p-7 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"><div><span className="eyebrow">Build with us</span><h2 className="h2 mt-2">Have an idea worth sharing?</h2><p className="text-fg-soft mt-2 max-w-xl">Plan a project, explore our work or connect with Rogers Tech Hub.</p></div><div className="flex flex-wrap gap-3"><Link to="/project-planner" className="btn-primary">Plan a project <ArrowRight className="h-4 w-4"/></Link><Link to="/portfolio" className="btn-outline">Explore projects</Link></div></div>{notice&&<p role="status" className="text-sm text-fg-soft mt-4">{notice}</p>}</div></section>
    </>
  );
}
