import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, Tag } from 'lucide-react';
import Seo from '@/components/Seo';
import { getPost, BLOG_POSTS } from '@/data/blog';
import { formatDate, readingTime } from '@/lib/utils';
import NotFound from '@/pages/NotFound';

export default function PostDetail() {
  const { slug } = useParams();
  const post = slug ? getPost(slug) : undefined;
  if (!post) return <NotFound />;
  const related = BLOG_POSTS.filter(p => p.slug !== post.slug).slice(0, 2);
  return (
    <>
      <Seo title={post.title} description={post.excerpt} path={`/blog/${post.slug}`} image={post.cover} type="article" />
      <article className="section">
        <div className="container-content max-w-3xl">
          <Link to="/blog" className="inline-flex items-center gap-1 text-sm text-fg-soft hover:text-fg mb-6"><ArrowLeft className="h-4 w-4" /> All articles</Link>
          <div className="card overflow-hidden mb-6"><img src={post.cover} alt={post.title} className="w-full aspect-video object-cover" /></div>
          <span className="badge bg-accent-600/10 text-accent-600">{post.category}</span>
          <h1 className="h1 mt-3 mb-4">{post.title}</h1>
          <div className="flex flex-wrap items-center gap-4 text-xs text-fg-soft mb-6">
            <span className="inline-flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {formatDate(post.date)}</span>
            <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {readingTime(post.body)} min read</span>
            <span className="inline-flex items-center gap-1"><Tag className="h-3.5 w-3.5" /> {post.tags.join(', ')}</span>
            <span>By {post.author}</span>
          </div>
          <div className="prose-content max-w-none text-fg-soft leading-relaxed space-y-4">
            {post.body.split('\n\n').map((para, i) => <p key={i}>{para}</p>)}
          </div>
          <div className="flex flex-wrap gap-2 mt-8">
            {post.tags.map(t => <span key={t} className="badge bg-bg-soft border border-border text-fg-soft">#{t}</span>)}
          </div>
        </div>
      </article>
      {related.length > 0 && (
        <section className="section bg-bg-soft">
          <div className="container-content max-w-3xl">
            <h2 className="h2 mb-6">Keep reading</h2>
            <div className="grid sm:grid-cols-2 gap-5">
              {related.map(p => (
                <Link key={p.slug} to={`/blog/${p.slug}`} className="card card-hover overflow-hidden group">
                  <div className="aspect-video overflow-hidden"><img src={p.cover} alt={p.title} loading="lazy" className="h-full w-full object-cover group-hover:scale-105 transition" /></div>
                  <div className="p-4"><h3 className="font-semibold">{p.title}</h3></div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
