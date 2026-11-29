import { Link } from 'react-router-dom';
import { Star, Quote } from 'lucide-react';
import Seo from '@/components/Seo';
import { useAuth } from '@/context/AuthContext';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { useEffect, useState } from 'react';

type Review = { id: string; name: string; rating: number; comment: string; created_at: string };

export default function Testimonials() {
  const { user } = useAuth();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      if (!isSupabaseConfigured) { setLoading(false); return; }
      const { data } = await supabase.from('reviews').select('id,name,rating,comment,created_at').eq('approved', true).order('created_at', { ascending: false }).limit(12);
      setReviews((data as Review[]) || []);
      setLoading(false);
    }
    load();
  }, []);

  const avg = reviews.length ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length : 0;

  return (
    <>
      <Seo title="Testimonials" description="Read testimonials and client reviews about Rogers Tech Hub." path="/testimonials" />
      <section className="section">
        <div className="container-content">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="eyebrow">Testimonials</span>
            <h1 className="h1 mt-2 mb-4">What clients say</h1>
            <p className="text-fg-soft">Real feedback from people we've worked with. We never invent testimonials.</p>
            {reviews.length > 0 && (
              <div className="inline-flex items-center gap-2 mt-4">
                <div className="flex">{[1,2,3,4,5].map(i => <Star key={i} className="h-5 w-5 fill-warning-400 text-warning-400" />)}</div>
                <span className="text-sm font-semibold">{avg.toFixed(1)} average from {reviews.length} reviews</span>
              </div>
            )}
          </div>
          {loading ? (
            <div className="grid md:grid-cols-3 gap-6">
              {[1,2,3].map(i => <div key={i} className="card p-6 h-48 shimmer rounded-2xl" />)}
            </div>
          ) : reviews.length === 0 ? (
            <div className="card p-8 text-center max-w-xl mx-auto">
              <Quote className="h-10 w-10 text-accent-600 mx-auto mb-3" />
              <h2 className="h3 mb-2">No testimonials yet</h2>
              <p className="text-fg-soft mb-4">Be the first to share your experience working with Rogers Tech Hub.</p>
              <Link to="/reviews" className="btn-primary">Leave a review</Link>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {reviews.map(r => (
                <div key={r.id} className="card p-6">
                  <Quote className="h-6 w-6 text-accent-600 mb-3" />
                  <p className="text-sm text-fg-soft italic mb-4">"{r.comment}"</p>
                  <div className="flex">{[1,2,3,4,5].map(i => <Star key={i} className={i <= r.rating ? 'h-4 w-4 fill-warning-400 text-warning-400' : 'h-4 w-4 text-fg-soft/30'} />)}</div>
                  <p className="text-sm font-semibold mt-3">{r.name}</p>
                </div>
              ))}
            </div>
          )}
          {!user && (
            <div className="text-center mt-10"><Link to="/reviews" className="btn-outline">Add your review</Link></div>
          )}
        </div>
      </section>
    </>
  );
}
