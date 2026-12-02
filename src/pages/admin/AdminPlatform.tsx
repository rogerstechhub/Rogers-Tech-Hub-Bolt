import { useCallback, useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { BookOpen, CalendarDays, MessageSquare, Package, RefreshCw, ShoppingBag, Users, Plus, Save, Trash2 } from 'lucide-react';

type Tab = 'products'|'courses'|'events'|'orders'|'community'|'members';
type Row = Record<string, any>;
const tabs:{id:Tab;label:string;icon:any}[]=[
 {id:'products',label:'Marketplace',icon:Package},{id:'courses',label:'Academy',icon:BookOpen},
 {id:'events',label:'Events',icon:CalendarDays},{id:'orders',label:'Orders',icon:ShoppingBag},
 {id:'community',label:'Community moderation',icon:MessageSquare},{id:'members',label:'Referrals & rewards',icon:Users}
];
const tables:Record<Tab,string>={products:'store_products',courses:'academy_courses',events:'hub_events',orders:'store_orders',community:'community_posts',members:'referrals'};
const input='w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none focus:border-blue-500 dark:border-white/10 dark:bg-white/5';
const panel='rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-white/10 dark:bg-[#101d33]';
const date=(v:any)=>v?new Date(v).toLocaleString():'—';
export default function AdminPlatform(){
 const [tab,setTab]=useState<Tab>('products');const [rows,setRows]=useState<Row[]>([]);
 const [loading,setLoading]=useState(false);const [error,setError]=useState('');const [notice,setNotice]=useState('');
 const [editing,setEditing]=useState(false);const [draft,setDraft]=useState<Row>({});
 const load=useCallback(async()=>{
  setLoading(true);setError('');
  const table=tables[tab];
  let q=(supabase as any).from(table).select('*').order('created_at',{ascending:false}).limit(200);
  if(tab==='community')q=q.select('*,profiles:profiles(full_name,email)').order('created_at',{ascending:false}).limit(200);
  const {data,error:e}=await q;
  if(e){setError(e.message);setRows([])}else setRows(data||[]);
  setLoading(false);
 },[tab]);
 useEffect(()=>{void load()},[load]);
 const startNew=()=>{
  const seed:Row=tab==='products'?{title:'',slug:'',description:'',category:'Digital resource',price_ugx:0,price_usd:0,cover_url:'',download_url:'',published:false}
   :tab==='courses'?{title:'',slug:'',description:'',level:'Beginner',lessons:[{title:'Introduction',url:'https://developer.mozilla.org/'}],published:false}
   :{title:'',description:'',starts_at:new Date(Date.now()+86400000).toISOString().slice(0,16),ends_at:'',location:'Online',event_url:'',published:false};
  setDraft(seed);setEditing(true);
 };
 const save=async()=>{
  const table=tables[tab];const payload={...draft};delete payload.id;delete payload.created_at;
  if(tab==='events'){payload.starts_at=new Date(payload.starts_at).toISOString();payload.ends_at=payload.ends_at?new Date(payload.ends_at).toISOString():null}
  const result=draft.id?await (supabase as any).from(table).update(payload).eq('id',draft.id):await (supabase as any).from(table).insert(payload);
  if(result.error){setError(result.error.message);return}
  setNotice('Saved successfully.');setEditing(false);await load();
 };
 const remove=async(row:Row)=>{
  if(!window.confirm('Permanently delete this record?'))return;
  const {error:e}=await (supabase as any).from(tables[tab]).delete().eq('id',row.id);
  if(e){setError(e.message);return}setNotice('Record deleted.');await load();
 };
 const update=async(row:Row,patch:Row)=>{
  const {error:e}=await (supabase as any).from(tables[tab]).update(patch).eq('id',row.id);
  if(e){setError(e.message);return}setNotice('Record updated.');await load();
 };
 const field=(label:string,key:string,type='text')=><label className="block text-xs font-semibold">{label}<input className={input+' mt-1'} type={type} value={draft[key]??''} onChange={e=>setDraft({...draft,[key]:type==='number'?Number(e.target.value):e.target.value})}/></label>;
 const toggle=(label:string,key:string)=><label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={!!draft[key]} onChange={e=>setDraft({...draft,[key]:e.target.checked})}/>{label}</label>;
 const title=tab==='products'?'Marketplace products':tab==='courses'?'Academy courses':tab==='events'?'Events':tab==='orders'?'Customer orders':tab==='community'?'Community posts':'Referral programme';
 return <section className="space-y-5">
  <div className={panel+' p-5'}><div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-lg font-bold">Platform operations</h2><p className="mt-1 text-sm text-slate-500">Publish and moderate the member-facing platform from this protected admin workspace.</p></div><button onClick={()=>void load()} className="rounded-xl border p-2.5 dark:border-white/10" aria-label="Refresh"><RefreshCw size={17} className={loading?'animate-spin':''}/></button></div>
   <div className="mt-5 flex gap-2 overflow-x-auto pb-1">{tabs.map(t=>{const Icon=t.icon;return <button key={t.id} onClick={()=>setTab(t.id)} className={'inline-flex shrink-0 items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold '+(tab===t.id?'bg-blue-600 text-white':'border border-slate-200 dark:border-white/10')}><Icon size={15}/>{t.label}</button>})}</div>
  </div>
  {error&&<div role="alert" className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">{error}</div>}
  {notice&&<div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800">{notice}<button onClick={()=>setNotice('')} className="ml-3 font-bold">Dismiss</button></div>}
  <div className={panel+' overflow-hidden'}>
   <div className="flex flex-wrap items-center justify-between gap-3 border-b p-5 dark:border-white/10"><div><h3 className="font-bold">{title}</h3><p className="mt-1 text-xs text-slate-500">{rows.length} records loaded</p></div>{['products','courses','events'].includes(tab)&&<button onClick={startNew} className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white"><Plus size={15}/> Add {tab==='products'?'product':tab==='courses'?'course':'event'}</button>}</div>
   {tab==='products'&&<div className="divide-y dark:divide-white/5">{rows.map(r=><div key={r.id} className="flex flex-wrap items-center gap-3 p-4"><div className="min-w-0 flex-1"><b className="text-sm">{r.title}</b><p className="text-xs text-slate-500">{r.category} · UGX {Number(r.price_ugx||0).toLocaleString()} · {r.published?'Published':'Draft'}</p></div><button onClick={()=>{setDraft(r);setEditing(true)}} className="rounded-lg border px-3 py-2 text-xs dark:border-white/10">Edit</button><button onClick={()=>void update(r,{published:!r.published})} className="rounded-lg border px-3 py-2 text-xs dark:border-white/10">{r.published?'Unpublish':'Publish'}</button><button onClick={()=>void remove(r)} className="rounded-lg border border-red-200 p-2 text-red-600"><Trash2 size={14}/></button></div>)}</div>}
   {tab==='courses'&&<div className="divide-y dark:divide-white/5">{rows.map(r=><div key={r.id} className="flex flex-wrap items-center gap-3 p-4"><div className="min-w-0 flex-1"><b className="text-sm">{r.title}</b><p className="text-xs text-slate-500">{r.level} · {(r.lessons||[]).length} lessons · {r.published?'Published':'Draft'}</p></div><button onClick={()=>{setDraft({...r,lessons:JSON.stringify(r.lessons||[],null,2)});setEditing(true)}} className="rounded-lg border px-3 py-2 text-xs dark:border-white/10">Edit</button><button onClick={()=>void update(r,{published:!r.published})} className="rounded-lg border px-3 py-2 text-xs dark:border-white/10">{r.published?'Unpublish':'Publish'}</button><button onClick={()=>void remove(r)} className="rounded-lg border border-red-200 p-2 text-red-600"><Trash2 size={14}/></button></div>)}</div>}
   {tab==='events'&&<div className="divide-y dark:divide-white/5">{rows.map(r=><div key={r.id} className="flex flex-wrap items-center gap-3 p-4"><div className="min-w-0 flex-1"><b className="text-sm">{r.title}</b><p className="text-xs text-slate-500">{date(r.starts_at)} · {r.location} · {r.published?'Published':'Draft'}</p></div><button onClick={()=>{setDraft({...r,starts_at:new Date(r.starts_at).toISOString().slice(0,16),ends_at:r.ends_at?new Date(r.ends_at).toISOString().slice(0,16):''});setEditing(true)}} className="rounded-lg border px-3 py-2 text-xs dark:border-white/10">Edit</button><button onClick={()=>void update(r,{published:!r.published})} className="rounded-lg border px-3 py-2 text-xs dark:border-white/10">{r.published?'Unpublish':'Publish'}</button><button onClick={()=>void remove(r)} className="rounded-lg border border-red-200 p-2 text-red-600"><Trash2 size={14}/></button></div>)}</div>}
   {tab==='orders'&&<div className="divide-y dark:divide-white/5">{rows.map(r=><div key={r.id} className="flex flex-wrap items-center gap-3 p-4"><div className="min-w-0 flex-1"><b className="text-sm">Order {r.id.slice(0,8)}</b><p className="text-xs text-slate-500">UGX {Number(r.amount_ugx||0).toLocaleString()} · {r.status} · {date(r.created_at)}</p><p className="text-[11px] text-slate-400">Payment ref: {r.payment_reference||'Not supplied'}</p></div><select className={input+' w-40'} value={r.status} onChange={e=>void update(r,{status:e.target.value})}><option value="payment_pending">Payment pending</option><option value="paid">Paid — manually verified</option><option value="cancelled">Cancelled</option><option value="refunded">Refunded</option></select></div>)}{!rows.length&&<p className="p-8 text-center text-sm text-slate-500">No orders yet. Payment processing is not connected.</p>}</div>}
   {tab==='community'&&<div className="divide-y dark:divide-white/5">{rows.map(r=><div key={r.id} className="flex flex-wrap items-start gap-3 p-4"><div className="min-w-0 flex-1"><b className="text-sm">{r.profiles?.full_name||'Community member'}</b><p className="mt-1 whitespace-pre-wrap text-sm">{r.body}</p><p className="mt-1 text-[11px] text-slate-400">{date(r.created_at)}</p></div><button onClick={()=>void remove(r)} className="rounded-lg border border-red-200 p-2 text-red-600"><Trash2 size={14}/></button></div>)}{!rows.length&&<p className="p-8 text-center text-sm text-slate-500">No community posts yet.</p>}</div>}
   {tab==='members'&&<div className="divide-y dark:divide-white/5">{rows.map(r=><div key={r.id} className="flex flex-wrap items-center gap-3 p-4"><div className="min-w-0 flex-1"><b className="text-sm">Code: {r.referral_code}</b><p className="text-xs text-slate-500">Referrer: {r.referrer_id} · Referred: {r.referred_user_id||'Not joined'} · {r.status}</p></div><span className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs dark:bg-white/10">{r.status}</span></div>)}{!rows.length&&<p className="p-8 text-center text-sm text-slate-500">No referral activity yet.</p>}</div>}
   {loading&&<p className="p-8 text-center text-sm text-slate-500">Loading records…</p>}
   {!loading&&!rows.length&&tab!=='orders'&&tab!=='community'&&tab!=='members'&&<p className="p-8 text-center text-sm text-slate-500">No records yet. Use the add button to create your first item.</p>}
  </div>
  {editing&&<div className="fixed inset-0 z-[110] grid place-items-center bg-slate-950/60 p-4"><div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl dark:bg-[#101d33]"><div className="mb-4 flex items-center justify-between"><h3 className="font-bold">{draft.id?'Edit':'Create'} {tab==='products'?'product':tab==='courses'?'course':'event'}</h3><button onClick={()=>setEditing(false)}>Close</button></div><div className="grid gap-3 sm:grid-cols-2">
   {field('Title','title')}{field('Slug','slug')}{tab==='products'&&<>{field('Category','category')}{field('Price (UGX)','price_ugx','number')}{field('Price (USD)','price_usd','number')}{field('Cover image URL','cover_url')}{field('Download URL','download_url')}</>}
   {tab==='courses'&&<>{field('Level','level')}<label className="block text-xs font-semibold sm:col-span-2">Lessons JSON<textarea className={input+' mt-1 min-h-36 font-mono'} value={typeof draft.lessons==='string'?draft.lessons:JSON.stringify(draft.lessons||[],null,2)} onChange={e=>setDraft({...draft,lessons:e.target.value})}/></label></>}
   {tab==='events'&&<>{field('Start date/time','starts_at','datetime-local')}{field('End date/time (optional)','ends_at','datetime-local')}{field('Location','location')}{field('Event URL','event_url')}</>}
   <label className="block text-xs font-semibold sm:col-span-2">Description<textarea className={input+' mt-1 min-h-24'} value={draft.description||''} onChange={e=>setDraft({...draft,description:e.target.value})}/></label>
   {toggle('Published / visible to members','published')}
  </div><div className="mt-5 flex justify-end gap-2"><button onClick={()=>setEditing(false)} className="rounded-xl border px-4 py-2 text-sm">Cancel</button><button onClick={()=>void save()} className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white"><Save size={15}/> Save</button></div></div></div>}
 </section>;
}
