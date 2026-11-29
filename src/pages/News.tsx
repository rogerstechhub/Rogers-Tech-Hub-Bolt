import Seo from '@/components/Seo';
import { NEWS } from '@/data/blog';
import { formatDate } from '@/lib/utils';

export default function News() {
  const sorted = [...NEWS].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  return (
    <>
      <Seo title="News & Updates" description="Latest news and announcements from Rogers Tech Hub." path="/news" />
      <section className="section">
        <div className="container-content max-w-3xl">
          <div className="text-center mb-10">
            <span className="eyebrow">News</span>
            <h1 className="h1 mt-2 mb-4">News & updates</h1>
            <p className="text-fg-soft">Announcements, new offerings and company updates.</p>
          </div>
          <div className="grid gap-4">
            {sorted.map(n => (
              <article key={n.slug} className="card p-6">
                <p className="text-xs text-fg-soft">{formatDate(n.date)}</p>
                <h2 className="h3 mt-1 mb-2">{n.title}</h2>
                <p className="text-sm text-fg-soft">{n.body}</p>
              </article>
            ))}
          </div>
          {sorted.length === 0 && <p className="text-center text-fg-soft mt-10">No news yet. Check back soon.</p>}
        </div>
      </section>
    </>
  );
}
