import { useState } from 'react';
import { Link } from 'react-router-dom';
import Seo from '@/components/Seo';
import { BLOG_POSTS } from '@/data/blog';
import { formatDate, readingTime } from '@/lib/utils';

const CATS = ['All', ...Array.from(new Set(BLOG_POSTS.map(p => p.category)))];

export default function Blog() {
  const [cat, setCat] = useState('All');
  const [q, setQ] = useState('');
  const posts = BLOG_POSTS.filter(p => (cat === 'All' || p.category === cat) && (p.title.toLowerCase().includes(q.toLowerCase()) || p.excerpt.toLowerCase().includes(q.toLowerCase())));
  return (
    <>
      <Seo title="Blog" description="Articles on web design, development, SEO and digital growth from Rogers Tech Hub." path="/blog" />
      <section className="section">
        <div className="container-content">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="eyebrow">Blog</span>
            <h1 className="h1 mt-2 mb-4">Insights & articles</h1>
            <p className="text-fg-soft">Practical writing on web design, development, SEO and growing your online presence.</p>
            <div className="max-w-md mx-auto mt-6"><input value={q} onChange={e => setQ(e.target.value)} placeholder="Search articles..." className="input" /></div>
          </div>
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {CATS.map(c => <button key={c} onClick={() => setCat(c)} className={cat === c ? 'badge bg-accent-600 text-white' : 'badge bg-bg-soft border border-border text-fg-soft'}>{c}</button>)}
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map(post => (
              <Link key={post.slug} to={`/blog/${post.slug}`} className="card card-hover overflow-hidden group">
                <div className="aspect-video overflow-hidden"><img src={post.cover} alt={post.title} loading="lazy" className="h-full w-full object-cover group-hover:scale-105 transition duration-500" /></div>
                <div className="p-5">
                  <span className="badge bg-accent-600/10 text-accent-600 mb-2">{post.category}</span>
                  <h2 className="h3 mb-1">{post.title}</h2>
                  <p className="text-sm text-fg-soft">{post.excerpt}</p>
                  <p className="text-xs text-fg-soft mt-3">{formatDate(post.date)} · {readingTime(post.body)} min read</p>
                </div>
              </Link>
            ))}
          </div>
          {posts.length === 0 && <p className="text-center text-fg-soft mt-10">No articles found.</p>}
        </div>
      </section>
    </>
  );
}
