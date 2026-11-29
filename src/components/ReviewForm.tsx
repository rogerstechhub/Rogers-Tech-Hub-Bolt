import { Star } from 'lucide-react';
import { useState, FormEvent } from 'react';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { cn } from '@/lib/utils';

export default function ReviewForm() {
  const [name, setName] = useState('');
  const [rating, setRating] = useState(5);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'ok' | 'error'>('idle');

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) return;
    if (!isSupabaseConfigured) { setStatus('error'); return; }
    setStatus('loading');
    try {
      const { error } = await supabase.from('reviews').insert({ name: name.trim(), rating, comment: comment.trim(), approved: false });
      if (error) throw error;
      setStatus('ok'); setName(''); setComment(''); setRating(5);
    } catch {
      setStatus('error');
    }
  }

  if (status === 'ok') {
    return (
      <div className="card p-6 text-center">
        <h3 className="h3 mb-2">Thank you for your review!</h3>
        <p className="text-sm text-fg-soft">Your review was saved and awaits moderation before publication.</p>
        <button className="btn-outline mt-4" onClick={() => setStatus('idle')}>Write another</button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="card p-6 grid gap-4">
      <h3 className="h3">Rate our website</h3>
      <div>
        <label className="label">Your rating</label>
        <div className="flex gap-1" role="radiogroup" aria-label="Rating">
          {[1, 2, 3, 4, 5].map(i => (
            <button type="button" key={i} aria-label={`${i} star`} aria-pressed={rating === i} onClick={() => setRating(i)} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(0)} className="p-1">
              <Star className={cn('h-7 w-7 transition', (hover || rating) >= i ? 'fill-warning-400 text-warning-400' : 'text-fg-soft/40')} />
            </button>
          ))}
        </div>
      </div>
      <div>
        <label className="label" htmlFor="rv-name">Name</label>
        <input id="rv-name" required value={name} onChange={e => setName(e.target.value)} className="input" placeholder="Your name" maxLength={100} />
      </div>
      <div>
        <label className="label" htmlFor="rv-comment">Review</label>
        <textarea id="rv-comment" required value={comment} onChange={e => setComment(e.target.value)} className="input min-h-24" placeholder="Tell us what you think" maxLength={2000} />
      </div>
      <button className="btn-primary" disabled={status === 'loading'}>{status === 'loading' ? 'Submitting…' : 'Submit review'}</button>
      {status === 'error' && <p role="alert" className="text-sm text-error-600">{!isSupabaseConfigured ? 'Review storage is unavailable. Please contact us directly for now.' : 'Something went wrong. Your review was not saved. Please try again.'}</p>}
      <p className="text-xs text-fg-soft">Reviews are moderated before publishing. Your review is only confirmed after database storage succeeds.</p>
    </form>
  );
}
