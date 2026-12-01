import { useEffect, useState } from 'react';
import { Navigate, Link } from 'react-router-dom';
import { LayoutDashboard, FolderOpen, Image, FileText, Users, Activity, Star, Mail, HelpCircle, Settings, Megaphone, MessageSquare, Check, Trash2 } from 'lucide-react';
import Seo from '@/components/Seo';
import { useAuth } from '@/context/AuthContext';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { cn } from '@/lib/utils';

type Tab = 'overview' | 'projects' | 'gallery' | 'blog' | 'users' | 'reviews' | 'inquiries' | 'support' | 'faqs' | 'news' | 'settings';

export default function Admin() {
  const { user, profile, loading } = useAuth();
  const [tab, setTab] = useState<Tab>('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  if (loading) return <div className="section container-content"><div className="card p-8 shimmer h-64 rounded-2xl" /></div>;
  if (!user) return <Navigate to="/login" state={{ from: '/admin' }} replace />;
  if (profile?.role !== 'admin') return <Navigate to="/dashboard" replace />;

  const tabs: { id: Tab; label: string; icon: any }[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'projects', label: 'Projects', icon: FolderOpen },
    { id: 'gallery', label: 'Gallery', icon: Image },
    { id: 'blog', label: 'Blog', icon: FileText },
    { id: 'users', label: 'Users', icon: Users },
    { id: 'reviews', label: 'Reviews', icon: Star },
    { id: 'inquiries', label: 'Inquiries', icon: Mail },
    { id: 'support', label: 'Support', icon: MessageSquare },
    { id: 'faqs', label: 'FAQs', icon: HelpCircle },
    { id: 'news', label: 'News', icon: Megaphone },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <>
      <Seo title="Admin Dashboard" description="Rogers Tech Hub admin dashboard." path="/admin" />
      <section className="section">
        <div className="container-content">
          <div className="mb-8">
            <h1 className="h1">Admin dashboard</h1>
            <p className="text-fg-soft mt-2">Manage users, projects, content and inquiries.</p>
          </div>
          <div className="grid lg:grid-cols-[220px_1fr] gap-6">
            <aside className="card p-3 self-start lg:sticky lg:top-20"><button className="btn-outline w-full lg:hidden mb-3" onClick={() => setMobileMenuOpen(v => !v)} aria-expanded={mobileMenuOpen}>{mobileMenuOpen ? 'Hide' : 'Show'} admin navigation</button><div className={mobileMenuOpen ? 'block' : 'hidden lg:block'}>
              <nav className="grid gap-1">
                {tabs.map(t => (
                  <button key={t.id} onClick={() => { setTab(t.id); setMobileMenuOpen(false); }} className={cn('flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-left', tab === t.id ? 'bg-accent-600 text-white' : 'text-fg-soft hover:bg-bg-soft')}>
                    <t.icon className="h-4 w-4" /> {t.label}
                  </button>
                ))}
              </nav></div>
            </aside>
            <div className="min-h-[60vh]">
              <AdminPanel tab={tab} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function AdminPanel({ tab }: { tab: Tab }) {
  if (!isSupabaseConfigured) {
    return <div className="card p-8 text-center text-fg-soft">Admin data is stored in Supabase. Connect the database to manage content here.</div>;
  }
  switch (tab) {
    case 'overview': return <Overview />;
    case 'inquiries': return <RecordManager table="inquiries" title="Inquiries" statuses={['new','contacted','in_progress','closed']} />;
    case 'reviews': return <ReviewsModeration />;
    case 'support': return <RecordManager table="support" title="Support tickets" statuses={['open','in_progress','resolved','closed']} />;
    case 'users': return <UsersPanel />;
    case 'projects': case 'gallery': case 'blog': case 'faqs': case 'news': case 'settings': return <CmsEditor section={tab} />;
    default: return <Placeholder tab={tab} />;
  }
}

function StatCard({ label, value, icon: Icon }: { label: string; value: number | string; icon: any }) {
  return (
    <div className="card p-5">
      <Icon className="h-5 w-5 text-accent-600 mb-2" />
      <p className="text-2xl font-bold font-display">{value}</p>
      <p className="text-xs text-fg-soft">{label}</p>
    </div>
  );
}

function useCount(table: string, filter?: string) {
  const [n, setN] = useState<number | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let cancelled = false;
    let q = supabase.from(table).select('*', { count: 'exact', head: true });
    if (filter) q = (q as any).eq('approved', false);
    q.then(({ count, error }) => {
      if (!cancelled) { setFailed(!!error); setN(error ? null : (count ?? 0)); }
    });
    return () => { cancelled = true; };
  }, [table, filter]);
  return failed ? 'Unavailable' : n === null ? '—' : n;
}

function Overview() {
  const inquiries = useCount('inquiries');
  const reviews = useCount('reviews', 'pending');
  const support = useCount('support');
  const users = useCount('profiles');
  const visits = useCount('website_visits');
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard label="Inquiries" value={inquiries} icon={Mail} />
      <StatCard label="Pending reviews" value={reviews} icon={Star} />
      <StatCard label="Support tickets" value={support} icon={MessageSquare} />
      <StatCard label="Registered members" value={users} icon={Users} />
      <StatCard label="Website visits" value={visits} icon={Activity} />
    </div>
  );
}

function Inquiries() {
  const [items, setItems] = useState<any[]>([]);
  useEffect(() => { supabase.from('inquiries').select('*').order('created_at', { ascending: false }).then(({ data }) => setItems(data || [])); }, []);
  if (items.length === 0) return <Empty label="inquiries" />;
  return <div className="grid gap-3">{items.map(i => <div key={i.id} className="card p-4"><div className="flex flex-wrap justify-between gap-2"><p className="font-semibold">{i.name}</p><span className="text-xs text-fg-soft">{new Date(i.created_at).toLocaleString()}</span></div><p className="text-sm text-fg-soft">{i.email} · {i.phone}</p><p className="text-sm mt-2">{i.description}</p><div className="flex flex-wrap gap-2 mt-2">{i.project_type && <span className="badge bg-bg-soft border border-border">{i.project_type}</span>}{i.budget && <span className="badge bg-bg-soft border border-border">{i.budget}</span>}</div></div>)}</div>;
}

function ReviewsModeration() {
  const [items, setItems] = useState<any[]>([]);
  async function load() { const { data } = await supabase.from('reviews').select('*').order('created_at', { ascending: false }); setItems(data || []); }
  useEffect(() => { load(); }, []);
  async function approve(id: string) { await supabase.from('reviews').update({ approved: true }).eq('id', id); load(); }
  async function remove(id: string) { await supabase.from('reviews').delete().eq('id', id); load(); }
  if (items.length === 0) return <Empty label="reviews" />;
  return <div className="grid gap-3">{items.map(r => <div key={r.id} className="card p-4"><div className="flex justify-between"><p className="font-semibold">{r.name} · {r.rating}★</p>{!r.approved && <span className="badge bg-warning-100 text-warning-700">Pending</span>}</div><p className="text-sm text-fg-soft mt-1">{r.comment}</p><div className="flex gap-2 mt-3">{!r.approved && <button onClick={() => approve(r.id)} className="btn-primary text-xs px-3 py-1.5">Approve</button>}<button onClick={() => remove(r.id)} className="btn-outline text-xs px-3 py-1.5">Delete</button></div></div>)}</div>;
}

function SupportPanel() {
  const [items, setItems] = useState<any[]>([]);
  useEffect(() => { supabase.from('support').select('*').order('created_at', { ascending: false }).then(({ data }) => setItems(data || [])); }, []);
  if (items.length === 0) return <Empty label="support tickets" />;
  return <div className="grid gap-3">{items.map(s => <div key={s.id} className="card p-4"><p className="font-semibold">{s.name} · <span className="text-fg-soft font-normal">{s.topic}</span></p><p className="text-sm text-fg-soft">{s.email}</p><p className="text-sm mt-2">{s.message}</p></div>)}</div>;
}

function UsersPanel() {
  const [items, setItems] = useState<any[]>([]);
  useEffect(() => { supabase.from('profiles').select('*').order('created_at', { ascending: false }).then(({ data }) => setItems(data || [])); }, []);
  if (items.length === 0) return <Empty label="users" />;
  return <div className="grid gap-3">{items.map(u => <div key={u.id} className="card p-4 flex items-center justify-between"><div><p className="font-semibold">{u.full_name || 'Unnamed'}</p><p className="text-sm text-fg-soft">{u.email}</p></div><span className="badge bg-accent-600/10 text-accent-600 capitalize">{u.role}</span></div>)}</div>;
}

 
function RecordManager({table,title,statuses}:{table:'inquiries'|'support',title:string,statuses:string[]}) {
 const [items,setItems]=useState<any[]>([]); const [error,setError]=useState('');
 async function load(){const {data,error}=await supabase.from(table).select('*').order('created_at',{ascending:false});if(error)setError(error.message);else setItems(data||[]);}
 useEffect(()=>{load();},[table]);
 async function change(id:string,status:string){const {error}=await supabase.from(table).update({status}).eq('id',id);if(error)setError(error.message);else load();}
 async function remove(id:string){if(!confirm('Delete this record?'))return;const {error}=await supabase.from(table).delete().eq('id',id);if(error)setError(error.message);else load();}
 return <div className="grid gap-3"><h2 className="h2">{title}</h2>{error&&<p className="text-sm text-error-600">{error}</p>}{items.length===0&&!error&&<Empty label={title.toLowerCase()}/>}
 {items.map(i=><article key={i.id} className="card p-4"><p className="font-semibold">{i.name} · {i.topic||i.project_type||'Message'}</p><p className="text-sm text-fg-soft">{i.email} · {i.created_at?new Date(i.created_at).toLocaleString():''}</p><p className="mt-2 text-sm whitespace-pre-wrap">{i.description||i.message}</p><div className="flex flex-wrap gap-2 mt-3"><select className="input max-w-48" value={i.status||statuses[0]} onChange={e=>change(i.id,e.target.value)}>{statuses.map(s=><option key={s} value={s}>{s.replace(/_/g,' ')}</option>)}</select><button className="btn-outline text-xs" onClick={()=>remove(i.id)}><Trash2 className="h-4 w-4"/>Delete</button></div></article>)}</div>;
}


function CmsEditor({section}:{section:'projects'|'gallery'|'blog'|'faqs'|'news'|'settings'|'projects'}) {
 const [items,setItems]=useState<any[]>([]); const [editing,setEditing]=useState<any>(null); const [error,setError]=useState('');
 async function load(){const {data,error}=await supabase.from('cms_content').select('*').eq('section',section).order('created_at',{ascending:false});if(error)setError(error.message);else setItems(data||[]);}
 useEffect(()=>{load();setEditing(null);},[section]);
 function blank(){setEditing({id:null,title:'',slug:'',content:'',published:false,metadata:{}});}
 async function save(){if(!editing?.title?.trim()){setError('Title is required');return;}const payload={section,title:editing.title,slug:editing.slug||null,content:editing.content||'',published:!!editing.published,metadata:editing.metadata||{},updated_at:new Date().toISOString()};const result=editing.id?await supabase.from('cms_content').update(payload).eq('id',editing.id):await supabase.from('cms_content').insert(payload);if(result.error){setError(result.error.message);return;}setEditing(null);setError('');load();}
 async function remove(id:string){if(!confirm('Delete this content?'))return;const {error}=await supabase.from('cms_content').delete().eq('id',id);if(error)setError(error.message);else load();}
 return <div className="grid gap-4"><div className="flex justify-between items-center"><h2 className="h2 capitalize">Manage {section}</h2><button className="btn-primary" onClick={blank}>Add new</button></div>{error&&<p className="text-sm text-error-600">{error}</p>}{editing&&<div className="card p-4 grid gap-3"><label className="grid gap-1 text-sm">Title<input className="input" value={editing.title} onChange={e=>setEditing({...editing,title:e.target.value})}/></label><label className="grid gap-1 text-sm">Slug<input className="input" value={editing.slug||''} onChange={e=>setEditing({...editing,slug:e.target.value})}/></label><label className="grid gap-1 text-sm">Content / description<textarea className="input min-h-40" value={editing.content||''} onChange={e=>setEditing({...editing,content:e.target.value})}/></label><label className="flex gap-2 items-center"><input type="checkbox" checked={!!editing.published} onChange={e=>setEditing({...editing,published:e.target.checked})}/>Published / visible</label><div className="flex gap-2"><button className="btn-primary" onClick={save}>Save</button><button className="btn-outline" onClick={()=>setEditing(null)}>Cancel</button></div></div>}{items.length===0&&!editing&&<Empty label={section}/>}<div className="grid gap-3">{items.map(item=><article key={item.id} className="card p-4"><div className="flex flex-wrap justify-between gap-2"><strong>{item.title}</strong><span className="text-xs">{item.published?'Published':'Draft'}</span></div><p className="text-sm text-fg-soft whitespace-pre-wrap mt-2">{item.content}</p><div className="flex gap-2 mt-3"><button className="btn-outline text-xs" onClick={()=>setEditing(item)}>Edit</button><button className="btn-outline text-xs" onClick={()=>remove(item.id)}>Delete</button></div></article>)}</div></div>;
}

function Placeholder({ tab }: { tab: Tab }) {
  return (
    <div className="card p-8 text-center">
      <p className="text-fg-soft mb-4">This section manages <strong>{tab}</strong> content.</p>
      <Link to="/" className="btn-outline">Back to site</Link>
    </div>
  );
}

function Empty({ label }: { label: string }) {
  return <div className="card p-8 text-center text-fg-soft">No {label} yet.</div>;
}
