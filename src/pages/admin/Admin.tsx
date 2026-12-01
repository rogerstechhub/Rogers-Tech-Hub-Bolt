import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import {
  Activity, ArrowUpRight, Bell, CheckCircle2, ChevronRight, Clock3,
  Command, LayoutDashboard, LogOut, Menu, RefreshCw, Search, ShieldCheck,
  Users, UserRound, X, Zap
} from 'lucide-react';
import Seo from '@/components/Seo';
import { useAuth } from '@/context/AuthContext';
import { supabase } from '@/lib/supabase';

type Member = {
  id: string;
  full_name: string | null;
  email: string | null;
  role: string | null;
  created_at: string | null;
};

type Section = 'overview' | 'members' | 'system';

const navItems: { id: Section; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'members', label: 'Members', icon: Users },
  { id: 'system', label: 'System', icon: Activity },
];

function dateLabel(value?: string | null) {
  if (!value) return 'Date unavailable';
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? 'Date unavailable' : date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
}

export default function Admin() {
  const { user, profile, loading: authLoading, signOut } = useAuth();
  const [section, setSection] = useState<Section>('overview');
  const [members, setMembers] = useState<Member[]>([]);
  const [totalMembers, setTotalMembers] = useState(0);
  const [loadingData, setLoadingData] = useState(true);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [mobileNav, setMobileNav] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const loadData = useCallback(async () => {
    setLoadingData(true);
    setError('');
    const [countResult, membersResult] = await Promise.all([
      supabase.from('profiles').select('id', { count: 'exact', head: true }),
      supabase.from('profiles')
        .select('id, full_name, email, role, created_at')
        .order('created_at', { ascending: false })
        .limit(100),
    ]);
    if (countResult.error || membersResult.error) {
      setError('Some dashboard data could not be loaded. Check that your Supabase profiles table has admin read access (RLS policies).');
    } else {
      setTotalMembers(countResult.count ?? 0);
      setMembers((membersResult.data ?? []) as Member[]);
      setLastUpdated(new Date());
    }
    setLoadingData(false);
  }, []);

  useEffect(() => {
    if (!authLoading && user && profile?.role === 'admin') void loadData();
  }, [authLoading, user, profile?.role, loadData]);

  const filteredMembers = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return members;
    return members.filter(member =>
      (member.full_name || '').toLowerCase().includes(term) ||
      (member.email || '').toLowerCase().includes(term) ||
      (member.role || '').toLowerCase().includes(term)
    );
  }, [members, query]);

  if (authLoading) {
    return <div className="min-h-[70vh] grid place-items-center p-6"><div className="card p-8 w-full max-w-md"><div className="shimmer h-5 rounded w-2/3 mb-4" /><div className="shimmer h-3 rounded w-full mb-2" /><div className="shimmer h-3 rounded w-4/5" /></div></div>;
  }
  if (!user) return <Navigate to="/login" state={{ from: '/admin' }} replace />;
  if (profile?.role !== 'admin') return <Navigate to="/dashboard" replace />;

  const adminName = profile.full_name || user.email?.split('@')[0] || 'Administrator';
  const adminInitial = adminName.slice(0, 1).toUpperCase();
  const admins = members.filter(member => member.role === 'admin').length;
  const regularMembers = Math.max(totalMembers - admins, 0);

  return (
    <>
      <Seo title="Admin Control Center" description="Secure Rogers Tech Hub administration dashboard." path="/admin" />
      <div className="min-h-[calc(100vh-4rem)] bg-[#f4f7fc] text-slate-900 dark:bg-[#080f20] dark:text-slate-100">
        <div className="mx-auto flex w-full max-w-[1600px]">
          {mobileNav && <button aria-label="Close navigation" className="fixed inset-0 z-40 bg-slate-950/50 lg:hidden" onClick={() => setMobileNav(false)} />}
          <aside className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-slate-200 bg-white px-5 py-6 transition-transform dark:border-white/10 dark:bg-[#0d172b] lg:sticky lg:top-16 lg:z-10 lg:h-[calc(100vh-4rem)] lg:translate-x-0 ${mobileNav ? 'translate-x-0' : '-translate-x-full'}`}>
            <div className="flex items-center justify-between">
              <Link to="/" className="flex items-center gap-3" onClick={() => setMobileNav(false)}>
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-600/20"><Command className="h-5 w-5" /></span>
                <span><strong className="block text-sm tracking-tight">Rogers Tech Hub</strong><span className="text-[11px] font-semibold uppercase tracking-[.18em] text-blue-600">Control center</span></span>
              </Link>
              <button className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-white/10 lg:hidden" onClick={() => setMobileNav(false)} aria-label="Close menu"><X className="h-5 w-5" /></button>
            </div>
            <div className="mt-10">
              <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[.2em] text-slate-400">Workspace</p>
              <nav className="grid gap-1">
                {navItems.map(item => {
                  const Icon = item.icon;
                  const active = section === item.id;
                  return <button key={item.id} onClick={() => { setSection(item.id); setMobileNav(false); }} className={`flex items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-semibold transition ${active ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/5'}`}><Icon className="h-[18px] w-[18px]" />{item.label}{active && <ChevronRight className="ml-auto h-4 w-4" />}</button>;
                })}
              </nav>
            </div>
            <div className="mt-auto rounded-2xl border border-blue-100 bg-blue-50 p-4 dark:border-blue-400/15 dark:bg-blue-400/5">
              <div className="mb-2 flex items-center gap-2 text-blue-700 dark:text-blue-300"><ShieldCheck className="h-4 w-4" /><span className="text-xs font-bold">Protected workspace</span></div>
              <p className="text-xs leading-5 text-slate-600 dark:text-slate-400">Admin access is restricted to accounts with the admin role.</p>
              <Link to="/" className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline dark:text-blue-300">View public website <ArrowUpRight className="h-3 w-3" /></Link>
            </div>
          </aside>

          <main className="min-w-0 flex-1 px-4 py-6 sm:px-7 lg:px-10 lg:py-9">
            <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <button className="rounded-xl border border-slate-200 bg-white p-2.5 text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 lg:hidden" onClick={() => setMobileNav(true)} aria-label="Open navigation"><Menu className="h-5 w-5" /></button>
                <div><p className="text-xs font-semibold uppercase tracking-[.18em] text-blue-600">Administration</p><h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">{section === 'overview' ? 'Overview' : section === 'members' ? 'Members' : 'System status'}</h1><p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Welcome back, {adminName}.</p></div>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => void loadData()} disabled={loadingData} className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10"><RefreshCw className={`h-4 w-4 ${loadingData ? 'animate-spin' : ''}`} /><span className="hidden sm:inline">Refresh</span></button>
                <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white py-1.5 pl-1.5 pr-3 dark:border-white/10 dark:bg-white/5"><span className="grid h-8 w-8 place-items-center rounded-lg bg-blue-600 text-xs font-bold text-white">{adminInitial}</span><span className="hidden max-w-36 truncate text-xs font-semibold sm:block">{adminName}</span></div>
                <button onClick={() => void signOut()} className="rounded-xl border border-slate-200 bg-white p-2.5 text-slate-500 transition hover:border-red-200 hover:text-red-600 dark:border-white/10 dark:bg-white/5" aria-label="Sign out"><LogOut className="h-4 w-4" /></button>
              </div>
            </header>

            {error && <div role="alert" className="mb-6 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-200"><Bell className="mt-0.5 h-4 w-4 shrink-0" />{error}</div>}

            {section === 'overview' && <>
              <div className="mb-7 overflow-hidden rounded-3xl bg-gradient-to-br from-[#10295b] via-[#174a9d] to-[#176fe5] p-6 text-white shadow-xl shadow-blue-900/10 sm:p-8">
                <div className="flex flex-wrap items-end justify-between gap-5">
                  <div className="max-w-xl"><span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider"><span className="h-1.5 w-1.5 rounded-full bg-emerald-300" /> Admin session active</span><h2 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">Your business, at a glance.</h2><p className="mt-2 max-w-lg text-sm leading-6 text-blue-100">A clear view of your Rogers Tech Hub membership and platform administration.</p></div>
                  <div className="rounded-2xl border border-white/20 bg-white/10 px-4 py-3 backdrop-blur"><p className="text-xs text-blue-100">Signed in as</p><p className="mt-1 max-w-64 truncate text-sm font-semibold">{user.email}</p><p className="mt-1 text-[11px] text-blue-100">Email and verification-code login</p></div>
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {[
                  { label: 'Total accounts', value: totalMembers, note: 'Profiles in your platform', icon: Users, tint: 'bg-blue-50 text-blue-700 dark:bg-blue-400/10 dark:text-blue-300' },
                  { label: 'Member accounts', value: regularMembers, note: 'Standard member profiles', icon: UserRound, tint: 'bg-violet-50 text-violet-700 dark:bg-violet-400/10 dark:text-violet-300' },
                  { label: 'Administrator accounts', value: admins, note: 'Accounts with admin role', icon: ShieldCheck, tint: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300' },
                ].map(stat => { const Icon = stat.icon; return <div key={stat.label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#101d33]"><div className="flex items-start justify-between"><div><p className="text-sm font-medium text-slate-500 dark:text-slate-400">{stat.label}</p><p className="mt-3 text-3xl font-bold tracking-tight">{loadingData ? '—' : stat.value.toLocaleString()}</p></div><span className={`grid h-11 w-11 place-items-center rounded-xl ${stat.tint}`}><Icon className="h-5 w-5" /></span></div><p className="mt-3 text-xs text-slate-500 dark:text-slate-400">{stat.note}</p></div>; })}
              </div>
              <div className="mt-7 grid gap-5 xl:grid-cols-[1.5fr_1fr]">
                <section className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-[#101d33]">
                  <div className="mb-5 flex items-center justify-between gap-3"><div><h3 className="font-bold">Recently registered</h3><p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Latest member profiles</p></div><button onClick={() => setSection('members')} className="text-xs font-semibold text-blue-600 hover:underline dark:text-blue-300">View all</button></div>
                  {members.slice(0, 5).map(member => <div key={member.id} className="flex items-center gap-3 border-t border-slate-100 py-3 first:border-0 dark:border-white/5"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-slate-100 text-xs font-bold text-slate-600 dark:bg-white/10 dark:text-slate-200">{(member.full_name || member.email || 'M').slice(0, 1).toUpperCase()}</span><div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold">{member.full_name || 'Unnamed member'}</p><p className="truncate text-xs text-slate-500 dark:text-slate-400">{member.email || 'No email recorded'}</p></div><span className="hidden text-xs text-slate-400 sm:block">{dateLabel(member.created_at)}</span></div>)}
                  {!loadingData && members.length === 0 && <p className="py-8 text-center text-sm text-slate-500">No member profiles found.</p>}
                  {loadingData && <div className="space-y-3">{[1,2,3].map(i => <div key={i} className="shimmer h-12 rounded-xl" />)}</div>}
                </section>
                <section className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-[#101d33]">
                  <div className="mb-5 flex items-center gap-2"><Zap className="h-4 w-4 text-blue-600" /><h3 className="font-bold">Quick actions</h3></div>
                  <button onClick={() => setSection('members')} className="flex w-full items-center gap-3 rounded-xl border border-slate-100 p-4 text-left transition hover:border-blue-200 hover:bg-blue-50/60 dark:border-white/5 dark:hover:border-blue-400/20 dark:hover:bg-blue-400/5"><Users className="h-5 w-5 text-blue-600" /><span className="flex-1"><strong className="block text-sm">Manage members</strong><small className="text-xs text-slate-500 dark:text-slate-400">Search and review registered accounts</small></span><ChevronRight className="h-4 w-4 text-slate-400" /></button>
                  <button onClick={() => void loadData()} className="mt-3 flex w-full items-center gap-3 rounded-xl border border-slate-100 p-4 text-left transition hover:border-blue-200 hover:bg-blue-50/60 dark:border-white/5 dark:hover:border-blue-400/20 dark:hover:bg-blue-400/5"><RefreshCw className="h-5 w-5 text-blue-600" /><span className="flex-1"><strong className="block text-sm">Refresh dashboard</strong><small className="text-xs text-slate-500 dark:text-slate-400">Fetch the latest profile data</small></span><ChevronRight className="h-4 w-4 text-slate-400" /></button>
                  <div className="mt-5 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400"><Clock3 className="h-4 w-4" />{lastUpdated ? `Updated ${lastUpdated.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}` : 'Waiting for first data refresh'}</div>
                </section>
              </div>
            </>}

            {section === 'members' && <section className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-[#101d33]">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-lg font-bold">Member directory</h2><p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Review registered accounts. Showing up to 100 most recent profiles.</p></div><span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-400/10 dark:text-blue-300">{totalMembers} total</span></div>
              <div className="relative mb-5 max-w-md"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" /><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search name, email or role…" className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15 dark:border-white/10 dark:bg-white/5" /></div>
              <div className="overflow-x-auto"><table className="w-full min-w-[600px] text-left text-sm"><thead><tr className="border-b border-slate-100 text-xs uppercase tracking-wider text-slate-400 dark:border-white/10"><th className="pb-3 font-semibold">Member</th><th className="pb-3 font-semibold">Role</th><th className="pb-3 font-semibold">Joined</th><th className="pb-3 font-semibold">Account ID</th></tr></thead><tbody>{filteredMembers.map(member => <tr key={member.id} className="border-b border-slate-50 last:border-0 dark:border-white/5"><td className="py-4"><div className="font-semibold">{member.full_name || 'Unnamed member'}</div><div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{member.email || 'No email'}</div></td><td className="py-4"><span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${member.role === 'admin' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300' : 'bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-slate-300'}`}>{member.role || 'member'}</span></td><td className="py-4 text-slate-500 dark:text-slate-400">{dateLabel(member.created_at)}</td><td className="py-4 font-mono text-xs text-slate-400">{member.id.slice(0, 8)}…</td></tr>)}</tbody></table></div>
              {!loadingData && filteredMembers.length === 0 && <div className="py-12 text-center"><Users className="mx-auto h-8 w-8 text-slate-300" /><p className="mt-3 text-sm font-semibold">No matching members</p><p className="mt-1 text-xs text-slate-500">Try another name, email or role.</p></div>}
              {loadingData && <p className="py-8 text-center text-sm text-slate-500">Loading member profiles…</p>}
            </section>}

            {section === 'system' && <section className="grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-[#101d33]"><div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300"><CheckCircle2 className="h-5 w-5" /></span><div><h2 className="font-bold">Admin authorization</h2><p className="text-xs text-slate-500 dark:text-slate-400">Current session access</p></div></div><p className="mt-5 text-sm text-slate-600 dark:text-slate-300">Your signed-in profile has the admin role. Access to this page is checked against the profile role.</p></div>
              <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-[#101d33]"><div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-blue-50 text-blue-700 dark:bg-blue-400/10 dark:text-blue-300"><ShieldCheck className="h-5 w-5" /></span><div><h2 className="font-bold">Email verification</h2><p className="text-xs text-slate-500 dark:text-slate-400">Authentication flow</p></div></div><p className="mt-5 text-sm text-slate-600 dark:text-slate-300">The website login requires an email and password followed by a one-time email verification code before granting access.</p></div>
              <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-[#101d33] md:col-span-2"><h2 className="font-bold">Platform links</h2><div className="mt-4 flex flex-wrap gap-3"><Link to="/dashboard" className="btn-outline">Member dashboard <ArrowUpRight className="h-4 w-4" /></Link><Link to="/" className="btn-outline">Public website <ArrowUpRight className="h-4 w-4" /></Link><a href="https://supabase.com/dashboard" target="_blank" rel="noreferrer" className="btn-outline">Supabase console <ArrowUpRight className="h-4 w-4" /></a></div></div>
            </section>}
            <footer className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-5 text-xs text-slate-400 dark:border-white/10"><span>© {new Date().getFullYear()} Rogers Tech Hub · Admin workspace</span><span>Secure administration</span></footer>
          </main>
        </div>
      </div>
    </>
  );
}
