import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import {
  Activity, ArrowUpRight, Bell, BookOpen, CheckCircle2, ChevronRight, Clock3,
  Command, FileText, FolderKanban, Image, LayoutDashboard, LogOut, Mail,
  Menu, MessageSquare, RefreshCw, Search, Settings, ShieldCheck, Star,
  Users, UserRound, X, Zap, BarChart3, History, Plus, Save, Trash2, ExternalLink
} from 'lucide-react';
import Seo from '@/components/Seo';
import { useAuth } from '@/context/AuthContext';
import { supabase } from '@/lib/supabase';

type Section = 'overview'|'content'|'projects'|'inquiries'|'reviews'|'support'|'members'|'analytics'|'notifications'|'settings'|'audit';
type RowData = Record<string, any>;
type Member = { id:string; full_name:string|null; email:string|null; role:string|null; created_at:string|null };
const nav: {id:Section;label:string;icon:any;group:string}[] = [
 {id:'overview',label:'Overview',icon:LayoutDashboard,group:'Workspace'},
 {id:'content',label:'Website CMS',icon:FileText,group:'Content'},
 {id:'projects',label:'Projects & portfolio',icon:FolderKanban,group:'Content'},
 {id:'inquiries',label:'Customer inquiries',icon:Mail,group:'Business'},
 {id:'reviews',label:'Reviews & ratings',icon:Star,group:'Business'},
 {id:'support',label:'Support tickets',icon:MessageSquare,group:'Business'},
 {id:'members',label:'Members & access',icon:Users,group:'People'},
 {id:'analytics',label:'Analytics',icon:BarChart3,group:'System'},
 {id:'notifications',label:'Notifications',icon:Bell,group:'System'},
 {id:'settings',label:'Site settings',icon:Settings,group:'System'},
 {id:'audit',label:'Audit logs',icon:History,group:'System'},
];
const modules: Record<'content'|'projects'|'inquiries'|'reviews'|'support', {table:string;title:string;columns:string[];editable:string[];status?:string}> = {
 content:{table:'cms_content',title:'Website content',columns:['title','section','slug','published','updated_at'],editable:['title','section','slug','content','published'],status:'published'},
 projects:{table:'cms_content',title:'Portfolio projects',columns:['title','section','slug','published','updated_at'],editable:['title','section','slug','content','published'],status:'published'},
 inquiries:{table:'inquiries',title:'Customer inquiries',columns:['name','email','project_type','budget','status','created_at'],editable:['status'],status:'status'},
 reviews:{table:'reviews',title:'Customer reviews',columns:['name','rating','comment','approved','created_at'],editable:['approved'],status:'approved'},
 support:{table:'support',title:'Support tickets',columns:['name','email','topic','status','created_at'],editable:['status'],status:'status'},
};
const pretty=(v:any)=>v===null||v===undefined?'—':typeof v==='boolean'?(v?'Yes':'No'):String(v);
const date=(v:any)=>v?new Date(v).toLocaleString(): '—';
const panel='rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-white/10 dark:bg-[#101d33]';
const input='w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none focus:border-blue-500 dark:border-white/10 dark:bg-white/5';
export default function Admin(){
 const {user,profile,loading:authLoading,signOut}=useAuth();
 const [section,setSection]=useState<Section>('overview');
 const [rows,setRows]=useState<RowData[]>([]);
 const [members,setMembers]=useState<Member[]>([]);
 const [counts,setCounts]=useState<Record<string,number>>({});
 const [visits,setVisits]=useState<RowData[]>([]);
 const [logs,setLogs]=useState<RowData[]>([]);
 const [settings,setSettings]=useState<RowData[]>([]);
 const [notifications,setNotifications]=useState<RowData[]>([]);
 const [loading,setLoading]=useState(false);
 const [error,setError]=useState('');
 const [query,setQuery]=useState('');
 const [mobileNav,setMobileNav]=useState(false);
 const [editing,setEditing]=useState<RowData|null>(null);
 const [draft,setDraft]=useState<RowData>({});
 const [notice,setNotice]=useState('');
 const [newSettingKey,setNewSettingKey]=useState('');
 const [newSettingValue,setNewSettingValue]=useState('{}');
 const [newNotice,setNewNotice]=useState({title:'',body:'',level:'info'});
 const adminName=profile?.full_name||user?.email?.split('@')[0]||'Administrator';
 const load=useCallback(async()=>{
  if(!user)return; setLoading(true);setError('');
  try{
   const table=(supabase as any).from;
   const [p,i,r,s,c,v,l,n,st]=await Promise.all([
    table('profiles').select('id,full_name,email,role,created_at').order('created_at',{ascending:false}).limit(150),
    table('inquiries').select('*').order('created_at',{ascending:false}).limit(100),
    table('reviews').select('*').order('created_at',{ascending:false}).limit(100),
    table('support').select('*').order('created_at',{ascending:false}).limit(100),
    table('cms_content').select('*').order('updated_at',{ascending:false}).limit(200),
    table('website_visits').select('*').order('visited_at',{ascending:false}).limit(500),
    table('admin_audit_logs').select('*').order('created_at',{ascending:false}).limit(100),
    table('admin_notifications').select('*').order('created_at',{ascending:false}).limit(50),
    table('site_settings').select('*').order('key')
   ]);
   const failures=[p,i,r,s,c,v,l,n,st].filter(x=>x.error);
   if(failures.length) setError('Some modules could not load. Check the admin RLS policies and table permissions in Supabase.');
   setMembers(p.data||[]);setVisits(v.data||[]);setLogs(l.data||[]);setNotifications(n.data||[]);setSettings(st.data||[]);
   setCounts({members:p.count??(p.data||[]).length,inquiries:(i.data||[]).length,reviews:(r.data||[]).length,support:(s.data||[]).length,content:(c.data||[]).length,visits:(v.data||[]).length});
   const contentRows=c.data||[];
   setRows(section==='content'?contentRows.filter((x:any)=>x.section!=='projects'):section==='projects'?contentRows.filter((x:any)=>x.section==='projects'):section==='inquiries'?(i.data||[]):section==='reviews'?(r.data||[]):section==='support'?(s.data||[]):[]);
  }catch(e:any){setError(e?.message||'Unable to load admin data.')}finally{setLoading(false)}
 },[user,section]);
 useEffect(()=>{if(!authLoading&&user&&profile?.role==='admin')void load()},[authLoading,user,profile?.role,load]);
 const audit=async(action:string,entity:string,id?:string,details:RowData={})=>{
  if(!user)return;
  await (supabase as any).from('admin_audit_logs').insert({actor_id:user.id,action,entity,entity_id:id||null,details});
 };
 const filtered=useMemo(()=>{const q=query.trim().toLowerCase();return !q?rows:rows.filter(row=>Object.values(row).some(v=>String(v??'').toLowerCase().includes(q)))},[rows,query]);
 const openEdit=(row:RowData|null)=>{setEditing(row);setDraft(row?{...row}:{section:section==='projects'?'projects':'pages',title:'',slug:'',content:'',published:false,metadata:{}})};
 const saveContent=async()=>{
  const isExisting=Boolean(draft.id);const payload: RowData={...draft,updated_at:new Date().toISOString()};delete payload.id;delete payload.created_at;
  const q=isExisting?(supabase as any).from('cms_content').update(payload).eq('id',draft.id):(supabase as any).from('cms_content').insert(payload);
  const {error:e}=await q;if(e){setError(e.message);return}await audit(isExisting?'update':'create','cms_content',draft.id,{title:draft.title});setEditing(null);setNotice('Content saved successfully.');await load();
 };
 const updateField=async(tableName:string,row:RowData,field:string,value:any)=>{
  const {error:e}=await (supabase as any).from(tableName).update({[field]:value}).eq('id',row.id);
  if(e){setError(e.message);return}await audit('update',tableName,row.id,{[field]:value});setNotice('Record updated.');await load();
 };
 const removeContent=async(row:RowData)=>{
  if(!window.confirm('Delete this content record permanently?'))return;
  const {error:e}=await (supabase as any).from('cms_content').delete().eq('id',row.id);if(e){setError(e.message);return}
  await audit('delete','cms_content',row.id,{title:row.title});setNotice('Content deleted.');await load();
 };
 const saveSetting=async()=>{
  let value:any;try{value=JSON.parse(newSettingValue)}catch{setError('Setting value must be valid JSON.');return}
  if(!newSettingKey.trim())return;
  const {error:e}=await (supabase as any).from('site_settings').upsert({key:newSettingKey.trim(),value,updated_by:user?.id,updated_at:new Date().toISOString()});
  if(e){setError(e.message);return}await audit('upsert','site_settings',newSettingKey);setNewSettingKey('');setNewSettingValue('{}');setNotice('Setting saved.');await load();
 };
 const createNotification=async()=>{
  const {error:e}=await (supabase as any).from('admin_notifications').insert(newNotice);
  if(e){setError(e.message);return}await audit('create','admin_notifications',undefined,{title:newNotice.title});setNewNotice({title:'',body:'',level:'info'});setNotice('Notification created.');await load();
 };
 if(authLoading)return <div className="min-h-[70vh] grid place-items-center"><div className={panel+' p-8'}>Loading secure admin workspace…</div></div>;
 if(!user)return <Navigate to="/login" state={{from:'/admin'}} replace/>;
 if(profile?.role!=='admin')return <Navigate to="/dashboard" replace/>;
 const current=nav.find(n=>n.id===section)!;
 const grouped=['Workspace','Content','Business','People','System'];
 const dayVisits=visits.filter(v=>Date.now()-new Date(v.visited_at).getTime()<86400000).length;
 const uniqueVisitors=new Set(visits.map(v=>v.visitor_id)).size;
 const renderRows=(kind:'content'|'projects'|'inquiries'|'reviews'|'support')=>{
  const config=modules[kind];const list=kind==='content'||kind==='projects'?rows:rows;
  return <div className={panel+' overflow-hidden'}>
   <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-5 dark:border-white/10"><div><h2 className="font-bold">{config.title}</h2><p className="mt-1 text-xs text-slate-500">Live records from your Supabase database.</p></div>{(kind==='content'||kind==='projects')&&<button onClick={()=>openEdit(null)} className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white"><Plus size={16}/> Add {kind==='projects'?'project':'content'}</button>}</div>
   <div className="border-b border-slate-100 p-4 dark:border-white/10"><div className="relative max-w-md"><Search className="absolute left-3 top-1/2 h-4 w-4 text-slate-400"/><input className={input+' pl-10'} value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search records…"/></div></div>
   <div className="overflow-x-auto"><table className="w-full min-w-[720px] text-left text-sm"><thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-400 dark:bg-white/5"><tr>{config.columns.map(col=><th key={col} className="px-4 py-3 font-semibold">{col.replace('_',' ')}</th>)}<th className="px-4 py-3">Actions</th></tr></thead><tbody>{filtered.map(row=><tr key={row.id} className="border-t border-slate-100 dark:border-white/5">{config.columns.map(col=><td key={col} className="max-w-64 px-4 py-3">{col==='created_at'||col==='updated_at'?<span className="text-xs text-slate-500">{date(row[col])}</span>:typeof row[col]==='boolean'?<span className={row[col]?'text-emerald-600':'text-amber-600'}>{pretty(row[col])}</span>:<span className="line-clamp-2">{pretty(row[col])}</span>}</td>)}<td className="px-4 py-3"><div className="flex items-center gap-2">{kind==='content'||kind==='projects'?<><button onClick={()=>openEdit(row)} className="rounded-lg border px-3 py-1.5 text-xs font-semibold dark:border-white/10">Edit</button><button onClick={()=>void removeContent(row)} className="rounded-lg border border-red-200 px-2 py-1.5 text-red-600"><Trash2 size={14}/></button></>:config.status&&<select className={input+' min-w-28 py-1.5'} value={String(row[config.status]??'')} onChange={e=>void updateField(config.table,row,config.status!,config.status==='approved'||config.status==='published'?e.target.value==='true':e.target.value)}>{(config.status==='approved'||config.status==='published'?[['true','Approved / Published'],['false','Pending / Draft']]:[['new','New'],['pending','Pending'],['in_progress','In progress'],['resolved','Resolved'],['closed','Closed']]).map(([v,l])=><option key={v} value={v}>{l}</option>)}</select>}</div></td></tr>)}</tbody></table></div>
   {!filtered.length&&<div className="p-12 text-center text-sm text-slate-500">{loading?'Loading records…':'No records found.'}</div>}
  </div>
 };
 return <><Seo title="Admin Control Center" description="Rogers Tech Hub administration workspace." path="/admin"/>
 <div className="min-h-[calc(100vh-4rem)] bg-[#f4f7fc] text-slate-900 dark:bg-[#080f20] dark:text-slate-100"><div className="mx-auto flex max-w-[1700px]">
 {mobileNav&&<button aria-label="Close navigation" className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={()=>setMobileNav(false)}/>}
 <aside className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-slate-200 bg-white px-4 py-5 transition-transform dark:border-white/10 dark:bg-[#0d172b] lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)] lg:translate-x-0 ${mobileNav?'translate-x-0':'-translate-x-full'}`}>
  <div className="flex items-center justify-between px-2"><Link to="/" className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-blue-600 text-white"><Command size={19}/></span><span><b className="block text-sm">Rogers Tech Hub</b><small className="text-[10px] font-bold uppercase tracking-widest text-blue-600">Admin Control Center</small></span></Link><button className="lg:hidden" onClick={()=>setMobileNav(false)}><X/></button></div>
  <nav className="mt-8 flex-1 space-y-5 overflow-y-auto">{grouped.map(group=><div key={group}><p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[.2em] text-slate-400">{group}</p><div className="space-y-1">{nav.filter(n=>n.group===group).map(item=>{const Icon=item.icon;return <button key={item.id} onClick={()=>{setSection(item.id);setQuery('');setMobileNav(false)}} className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-semibold ${section===item.id?'bg-blue-600 text-white':'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/5'}`}><Icon size={17}/>{item.label}{section===item.id&&<ChevronRight className="ml-auto" size={15}/>}</button>})}</div></div>)}</nav>
  <div className="rounded-xl border border-blue-100 bg-blue-50 p-3 dark:border-blue-400/15 dark:bg-blue-400/5"><div className="flex items-center gap-2 text-xs font-bold text-blue-700 dark:text-blue-300"><ShieldCheck size={15}/> Protected workspace</div><p className="mt-1 text-[11px] leading-4 text-slate-500">Database access is controlled by Supabase administrator policies.</p></div>
 </aside>
 <main className="min-w-0 flex-1 p-4 sm:p-7 lg:p-9">
  <header className="mb-7 flex flex-wrap items-center justify-between gap-4"><div className="flex items-center gap-3"><button onClick={()=>setMobileNav(true)} className="rounded-xl border bg-white p-2.5 dark:border-white/10 dark:bg-white/5 lg:hidden"><Menu/></button><div><p className="text-[10px] font-bold uppercase tracking-[.2em] text-blue-600">Administration / {current.group}</p><h1 className="mt-1 text-2xl font-bold sm:text-3xl">{current.label}</h1><p className="mt-1 text-sm text-slate-500">Welcome back, {adminName}.</p></div></div><div className="flex items-center gap-2"><button onClick={()=>void load()} disabled={loading} className="rounded-xl border border-slate-200 bg-white p-2.5 dark:border-white/10 dark:bg-white/5"><RefreshCw size={17} className={loading?'animate-spin':''}/></button><span className="hidden rounded-xl border bg-white px-3 py-2 text-xs font-semibold dark:border-white/10 dark:bg-white/5 sm:block">{user.email}</span><button onClick={()=>void signOut()} className="rounded-xl border border-slate-200 bg-white p-2.5 text-slate-500 dark:border-white/10 dark:bg-white/5"><LogOut size={17}/></button></div></header>
  {error&&<div role="alert" className="mb-5 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">{error}</div>}{notice&&<div className="mb-5 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800">{notice}<button className="ml-3 font-bold" onClick={()=>setNotice('')}>Dismiss</button></div>}
  {section==='overview'&&<><div className="mb-6 rounded-3xl bg-gradient-to-br from-[#10295b] via-[#174a9d] to-[#176fe5] p-6 text-white shadow-xl sm:p-8"><div className="flex flex-wrap items-end justify-between gap-4"><div><span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider">Administrator session</span><h2 className="mt-4 text-2xl font-bold sm:text-3xl">Your platform command center.</h2><p className="mt-2 max-w-xl text-sm text-blue-100">Manage content, customers, members and operations from one secure workspace.</p></div><div className="rounded-xl border border-white/20 bg-white/10 p-3 text-sm"><ShieldCheck className="mb-2" size={22}/>Access protected by Supabase RLS</div></div></div>
   <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{[{label:'Members',value:counts.members,icon:Users},{label:'Inquiries',value:counts.inquiries,icon:Mail},{label:'Reviews',value:counts.reviews,icon:Star},{label:'Website visits',value:counts.visits,icon:Activity},{label:'CMS records',value:counts.content,icon:FileText},{label:'Support tickets',value:counts.support,icon:MessageSquare},{label:'Visits today',value:dayVisits,icon:Clock3},{label:'Unique visitors sampled',value:uniqueVisitors,icon:UserRound}].map(s=>{const Icon=s.icon;return <div key={s.label} className={panel+' p-5'}><div className="flex items-center justify-between"><p className="text-sm text-slate-500">{s.label}</p><Icon className="text-blue-600" size={19}/></div><p className="mt-3 text-3xl font-bold">{s.value??'—'}</p></div>})}</div>
   <div className="mt-6 grid gap-5 xl:grid-cols-2"><div className={panel+' p-5'}><h2 className="font-bold">Quick access</h2><div className="mt-4 grid gap-2 sm:grid-cols-2">{nav.filter(x=>x.id!=='overview').map(x=>{const Icon=x.icon;return <button key={x.id} onClick={()=>setSection(x.id)} className="flex items-center gap-3 rounded-xl border border-slate-100 p-3 text-left text-sm font-semibold hover:border-blue-200 hover:bg-blue-50/50 dark:border-white/5 dark:hover:bg-blue-400/5"><Icon className="text-blue-600" size={17}/>{x.label}<ChevronRight className="ml-auto text-slate-400" size={15}/></button>})}</div></div><div className={panel+' p-5'}><h2 className="font-bold">Recently registered members</h2>{members.slice(0,6).map(m=><div key={m.id} className="flex items-center gap-3 border-t py-3 first:border-0 dark:border-white/5"><span className="grid h-9 w-9 place-items-center rounded-full bg-blue-50 text-xs font-bold text-blue-700">{(m.full_name||m.email||'M')[0].toUpperCase()}</span><div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold">{m.full_name||'Unnamed member'}</p><p className="truncate text-xs text-slate-500">{m.email}</p></div><span className="text-xs text-slate-400">{date(m.created_at).split(',')[0]}</span></div>)}{!members.length&&<p className="py-8 text-sm text-slate-500">No member records returned.</p>}</div></div>
  </>}
  {(section==='content'||section==='projects'||section==='inquiries'||section==='reviews'||section==='support')&&renderRows(section)}
  {section==='members'&&<div className={panel+' overflow-hidden'}><div className="border-b p-5 dark:border-white/10"><h2 className="font-bold">Member directory</h2><p className="mt-1 text-xs text-slate-500">Review registered accounts and roles. Role changes are intentionally not exposed in this basic dashboard.</p><input className={input+' mt-4 max-w-md'} value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search members…"/></div><div className="overflow-x-auto"><table className="w-full min-w-[620px] text-left text-sm"><thead className="bg-slate-50 text-xs uppercase text-slate-400 dark:bg-white/5"><tr>{['Name','Email','Role','Joined','User ID'].map(x=><th className="px-4 py-3" key={x}>{x}</th>)}</tr></thead><tbody>{members.filter(m=>[m.full_name,m.email,m.role].join(' ').toLowerCase().includes(query.toLowerCase())).map(m=><tr key={m.id} className="border-t dark:border-white/5"><td className="px-4 py-3 font-semibold">{m.full_name||'Unnamed'}</td><td className="px-4 py-3">{m.email}</td><td className="px-4 py-3">{m.role||'member'}</td><td className="px-4 py-3 text-xs text-slate-500">{date(m.created_at)}</td><td className="px-4 py-3 font-mono text-xs">{m.id.slice(0,8)}…</td></tr>)}</tbody></table></div></div>}
  {section==='analytics'&&<div className="grid gap-5 xl:grid-cols-2"><div className={panel+' p-5'}><h2 className="font-bold">Traffic summary</h2><p className="mt-1 text-xs text-slate-500">Latest 500 tracked page visits.</p><div className="mt-6 space-y-4">{Object.entries(visits.reduce((a:any,v:any)=>{a[v.path]=(a[v.path]||0)+1;return a},{})).sort((a:any,b:any)=>b[1]-a[1]).slice(0,10).map(([path,count]:any)=>{const max=Math.max(...Object.values(visits.reduce((a:any,v:any)=>{a[v.path]=(a[v.path]||0)+1;return a},{})) as number[],1);return <div key={path}><div className="mb-1 flex justify-between gap-3 text-xs"><span className="truncate">{path}</span><b>{count}</b></div><div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-white/10"><div className="h-full rounded-full bg-blue-600" style={{width:(count/max*100)+'%'}}/></div></div>})}</div></div><div className={panel+' p-5'}><h2 className="font-bold">Recent page visits</h2>{visits.slice(0,12).map(v=><div key={v.id} className="flex justify-between gap-3 border-t py-3 text-xs dark:border-white/5"><span className="truncate font-semibold">{v.path}</span><span className="shrink-0 text-slate-500">{date(v.visited_at)}</span></div>)}</div></div>}
  {section==='notifications'&&<div className="grid gap-5 xl:grid-cols-[.8fr_1.2fr]"><div className={panel+' p-5'}><h2 className="font-bold">Create admin notification</h2><div className="mt-4 space-y-3"><input className={input} placeholder="Notification title" value={newNotice.title} onChange={e=>setNewNotice({...newNotice,title:e.target.value})}/><textarea className={input+' min-h-28'} placeholder="Message" value={newNotice.body} onChange={e=>setNewNotice({...newNotice,body:e.target.value})}/><select className={input} value={newNotice.level} onChange={e=>setNewNotice({...newNotice,level:e.target.value})}><option value="info">Info</option><option value="success">Success</option><option value="warning">Warning</option><option value="critical">Critical</option></select><button onClick={()=>void createNotification()} disabled={!newNotice.title.trim()} className="rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white">Publish notification</button></div></div><div className={panel+' p-5'}><h2 className="font-bold">Notification history</h2>{notifications.map(n=><div key={n.id} className="border-t py-3 dark:border-white/5"><div className="flex justify-between gap-3"><b className="text-sm">{n.title}</b><span className="text-xs text-slate-400">{n.level}</span></div><p className="mt-1 text-xs text-slate-500">{n.body}</p><p className="mt-1 text-[10px] text-slate-400">{date(n.created_at)}</p></div>)}</div></div>}
  {section==='settings'&&<div className="grid gap-5 xl:grid-cols-[.8fr_1.2fr]"><div className={panel+' p-5'}><h2 className="font-bold">Site configuration store</h2><p className="mt-1 text-xs text-slate-500">Save structured settings as JSON. These are stored securely and do not automatically change frontend content until connected to a page.</p><div className="mt-4 space-y-3"><input className={input} placeholder="Setting key (e.g. announcement)" value={newSettingKey} onChange={e=>setNewSettingKey(e.target.value)}/><textarea className={input+' min-h-32 font-mono text-xs'} value={newSettingValue} onChange={e=>setNewSettingValue(e.target.value)}/><button onClick={()=>void saveSetting()} className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white"><Save size={15}/> Save setting</button></div></div><div className={panel+' p-5'}><h2 className="font-bold">Saved settings</h2>{settings.map(s=><div key={s.key} className="border-t py-3 dark:border-white/5"><b className="text-sm">{s.key}</b><pre className="mt-1 overflow-x-auto whitespace-pre-wrap text-xs text-slate-500">{JSON.stringify(s.value,null,2)}</pre></div>)}</div></div>}
  {section==='audit'&&<div className={panel+' overflow-hidden'}><div className="border-b p-5 dark:border-white/10"><h2 className="font-bold">Administrator activity log</h2><p className="mt-1 text-xs text-slate-500">Records actions performed by this control center.</p></div>{logs.map(log=><div key={log.id} className="flex flex-wrap items-start justify-between gap-3 border-b p-4 text-sm dark:border-white/5"><div><b>{log.action} · {log.entity}</b><p className="mt-1 text-xs text-slate-500">{JSON.stringify(log.details||{})}</p></div><span className="text-xs text-slate-400">{date(log.created_at)}</span></div>)}{!logs.length&&<p className="p-8 text-sm text-slate-500">No audit events recorded yet.</p>}</div>}
  <footer className="mt-8 flex flex-wrap justify-between gap-3 border-t pt-5 text-xs text-slate-400 dark:border-white/10"><span>© {new Date().getFullYear()} Rogers Tech Hub · Secure admin workspace</span><div className="flex gap-4"><a href="https://app.brevo.com/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1">Brevo <ExternalLink size={12}/></a><a href="https://supabase.com/dashboard/project/kmdshraspqvmuqgmzigw" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1">Supabase <ExternalLink size={12}/></a><a href="https://vercel.com/dashboard" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1">Vercel <ExternalLink size={12}/></a></div></footer>
 </main></div></div>
 {editing&&<div className="fixed inset-0 z-[100] grid place-items-center bg-slate-950/60 p-4"><div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl dark:bg-[#101d33]"><div className="mb-4 flex items-center justify-between"><h2 className="text-lg font-bold">{draft.id?'Edit':'Create'} {section==='projects'?'project':'CMS content'}</h2><button onClick={()=>setEditing(null)}><X/></button></div><div className="space-y-3"><label className="block text-xs font-semibold">Title<input className={input+' mt-1'} value={draft.title||''} onChange={e=>setDraft({...draft,title:e.target.value})}/></label><label className="block text-xs font-semibold">Section<input className={input+' mt-1'} value={draft.section||''} onChange={e=>setDraft({...draft,section:e.target.value})}/></label><label className="block text-xs font-semibold">Slug<input className={input+' mt-1'} value={draft.slug||''} onChange={e=>setDraft({...draft,slug:e.target.value})}/></label><label className="block text-xs font-semibold">Content<textarea className={input+' mt-1 min-h-48'} value={draft.content||''} onChange={e=>setDraft({...draft,content:e.target.value})}/></label><label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={Boolean(draft.published)} onChange={e=>setDraft({...draft,published:e.target.checked})}/> Published / visible</label></div><div className="mt-5 flex justify-end gap-2"><button onClick={()=>setEditing(null)} className="rounded-xl border px-4 py-2 text-sm">Cancel</button><button onClick={()=>void saveContent()} disabled={!draft.title?.trim()} className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white">Save content</button></div></div></div>}
 </>;
}
