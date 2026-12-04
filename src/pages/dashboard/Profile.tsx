import { useState, FormEvent } from 'react';
import { Navigate, Link } from 'react-router-dom';
import { User, Save, Check } from 'lucide-react';
import Seo from '@/components/Seo';
import { useAuth } from '@/context/AuthContext';
import { supabase } from '@/lib/supabase';

export default function Profile() {
  const { user, profile, loading, refreshProfile, signOut } = useAuth();
  const [name, setName] = useState(profile?.full_name || '');
  const [avatar, setAvatar] = useState(profile?.avatar_url || '');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');

  if (loading) return <div className="section container-content"><div className="card p-8 shimmer h-64 rounded-2xl" /></div>;
  if (!user) return <Navigate to="/login" state={{ from: '/dashboard/profile' }} replace />;

  async function save(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setSaved(false);
    setError('');
    try {
      const cleanName = name.trim();
      const cleanAvatar = avatar.trim();
      if (!cleanName) throw new Error('Please enter your full name.');
      if (cleanAvatar && !/^https:\/\//i.test(cleanAvatar)) {
        throw new Error('Avatar URL must start with https://.');
      }
      const { error: updateError } = await supabase
        .from('profiles')
        .update({ full_name: cleanName, avatar_url: cleanAvatar || null })
        .eq('id', user!.id);
      if (updateError) throw updateError;
      await refreshProfile();
      setName(cleanName);
      setAvatar(cleanAvatar);
      setSaved(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to save your profile. Please try again.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <Seo title="Profile & Settings" description="Manage your profile and account settings." path="/dashboard/profile" />
      <section className="section">
        <div className="container-content max-w-2xl">
          <Link to="/dashboard" className="text-sm text-fg-soft hover:text-fg mb-4 inline-block">← Back to dashboard</Link>
          <h1 className="h1 mb-6">Profile & settings</h1>
          <form onSubmit={save} className="card p-6 grid gap-5">
            <div className="flex items-center gap-4">
              {avatar ? <img src={avatar} alt="" className="h-16 w-16 rounded-full object-cover" /> : <div className="h-16 w-16 rounded-full bg-accent-600/10 text-accent-600 grid place-items-center"><User className="h-7 w-7" /></div>}
              <div>
                <p className="font-semibold">{profile?.full_name || 'Member'}</p>
                <p className="text-sm text-fg-soft">{user.email}</p>
                <span className="badge bg-accent-600/10 text-accent-600 mt-1 capitalize">{profile?.role || 'member'}</span>
              </div>
            </div>
            <div><label className="label" htmlFor="p-name">Full name</label><input id="p-name" value={name} onChange={e => setName(e.target.value)} className="input" required maxLength={100} /></div>
            <div><label className="label" htmlFor="p-avatar">Avatar URL</label><input id="p-avatar" type="url" value={avatar} onChange={e => setAvatar(e.target.value)} className="input" placeholder="https://..." /></div>
            <div><label className="label" htmlFor="p-email">Email</label><input id="p-email" value={user.email || ''} disabled className="input opacity-60" /></div>
            <div className="flex flex-wrap items-center gap-3">
              <button className="btn-primary" disabled={saving}><Save className="h-4 w-4" /> {saving ? 'Saving...' : 'Save changes'}</button>
              {saved && <span role="status" className="text-sm text-success-600 inline-flex items-center gap-1"><Check className="h-4 w-4" /> Saved</span>}
              {error && <p role="alert" className="w-full text-sm text-red-500">{error}</p>}
            </div>
          </form>
          <div className="card p-6 mt-6">
            <h2 className="h3 mb-3">Account</h2>
            <button onClick={() => signOut()} className="btn-outline">Sign out</button>
          </div>
        </div>
      </section>
    </>
  );
}
