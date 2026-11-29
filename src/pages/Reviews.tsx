import { useEffect, useState } from 'react';
import { Star, MessageSquare } from 'lucide-react';
import Seo from '@/components/Seo';
import ReviewForm from '@/components/ReviewForm';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';

type Review = { id: string; name: string; rating: number; comment: string; created_at: string };

function Stars({ n }: { n: number }) {
  return <div className="flex">{[1,2,3,4,5].map(i => <Star key={i} className={i <= n ? 'h-4 w-4 fill-warning-400 text-warning-400' : 'h-4 w-4 text-fg-soft/30'} />)}</div>;
}

export default function Reviews() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [dist, setDist] = useState<Record<number, number>>({5:0,4:0,3:0,2:0,1:0});

  async function load() {
    if (!isSupabaseConfigured) { setLoading(false); return; }
    const { data } = await supabase.from('reviews').select('id,name,rating,comment,created_at').eq('approved', true).order('created_at', { ascending: false });
    const list = (data as Review[]) || [];
    setReviews(list);
    const d: Record<number, number> = {5:0,4:0,3:0,2:0,1:0};
    list.forEach(r => { d[r.rating] = (d[r.rating] || 0) + 1; });
    setDist(d);
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  const total = reviews.length;
  const avg = total ? reviews.reduce((s, r) => s + r.rating, 0) / total : 0;

  return (
    <>
      <Seo title="Reviews & Ratings" description="Read and leave reviews and ratings for Rogers Tech Hub." path="/reviews" />
      <section className="section">
        <div className="container-content">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="eyebrow">Reviews</span>
            <h1 className="h1 mt-2 mb-4">Website ratings & reviews</h1>
            <p className="text-fg-soft">We collect honest feedback from visitors and clients. All reviews are moderated before publishing.</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="card p-6 self-start">
              <h2 className="h3 mb-4">Rating summary</h2>
              <div className="text-center mb-4">
                <p className="text-4xl font-bold font-display">{avg.toFixed(1)}</p>
                <Stars n={Math.round(avg)} />
                <p className="text-xs text-fg-soft mt-1">{total} review{total !== 1 ? 's' : ''}</p>
              </div>
              <div className="grid gap-2">
                {[5,4,3,2,1].map(n => (
                  <div key={n} className="flex items-center gap-2 text-xs">
                    <span className="w-6 flex items-center gap-0.5">{n}<Star className="h-3 w-3 fill-warning-400 text-warning-400" /></span>
                    <div className="flex-1 h-2 rounded-full bg-bg-soft overflow-hidden"><div className="h-full bg-warning-400" style={{ width: `${total ? (dist[n]/total)*100 : 0}%` }} /></div>
                    <span className="w-6 text-right text-fg-soft">{dist[n]}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-2 grid gap-6">
              <ReviewForm />
              <div>
                <h2 className="h3 mb-4 flex items-center gap-2"><MessageSquare className="h-5 w-5 text-accent-600" /> Published reviews</h2>
                {loading ? (
                  <div className="grid gap-3">{[1,2].map(i => <div key={i} className="card p-5 h-24 shimmer rounded-2xl" />)}</div>
                ) : reviews.length === 0 ? (
                  <div className="card p-6 text-center text-fg-soft">No published reviews yet. Be the first!</div>
                ) : (
                  <div className="grid gap-4">
                    {reviews.map(r => (
                      <div key={r.id} className="card p-5">
                        <div className="flex items-center justify-between mb-2">
                          <p className="font-semibold">{r.name}</p>
                          <Stars n={r.rating} />
                        </div>
                        <p className="text-sm text-fg-soft">{r.comment}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
