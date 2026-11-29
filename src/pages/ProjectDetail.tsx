import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Check } from 'lucide-react';
import Seo from '@/components/Seo';
import { getProject, PROJECTS } from '@/data/projects';
import { whatsappText } from '@/lib/site';
import NotFound from '@/pages/NotFound';

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = slug ? getProject(slug) : undefined;
  if (!project) return <NotFound />;
  const related = PROJECTS.filter(p => p.slug !== project.slug).slice(0, 3);
  return (
    <>
      <Seo title={project.title} description={project.description} path={`/portfolio/${project.slug}`} image={project.image} />
      <section className="section">
        <div className="container-content">
          <Link to="/portfolio" className="inline-flex items-center gap-1 text-sm text-fg-soft hover:text-fg mb-6"><ArrowLeft className="h-4 w-4" /> All projects</Link>
          <div className="card overflow-hidden mb-8"><img src={project.image} alt={project.title} className="w-full aspect-video object-cover" /></div>
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <span className="badge bg-accent-600/10 text-accent-600">{project.category}</span>
              <h1 className="h1 mt-3 mb-4">{project.title}</h1>
              <p className="text-lg text-fg-soft mb-6">{project.longDescription}</p>
              {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn-primary inline-flex">Visit live site <ExternalLink className="h-4 w-4" /></a>}
            </div>
            <aside className="grid gap-4 self-start">
              <div className="card p-6">
                <h2 className="h3 mb-3">Project details</h2>
                <dl className="grid gap-2 text-sm">
                  <div className="flex justify-between"><dt className="text-fg-soft">Client</dt><dd className="font-medium">{project.client}</dd></div>
                  <div className="flex justify-between"><dt className="text-fg-soft">Year</dt><dd className="font-medium">{project.year}</dd></div>
                  <div className="flex justify-between"><dt className="text-fg-soft">Category</dt><dd className="font-medium">{project.category}</dd></div>
                </dl>
              </div>
              <div className="card p-6">
                <h2 className="h3 mb-3">Technologies</h2>
                <div className="flex flex-wrap gap-2">{project.technologies.map(t => <span key={t} className="badge bg-bg-soft border border-border text-fg-soft">{t}</span>)}</div>
              </div>
              <a href={whatsappText(`I'd like a project similar to ${project.title}.`)} target="_blank" rel="noreferrer" className="btn-whatsapp">Discuss a similar project</a>
            </aside>
          </div>
          <div className="mt-12">
            <h2 className="h2 mb-6">More projects</h2>
            <div className="grid sm:grid-cols-3 gap-5">
              {related.map(p => (
                <Link key={p.slug} to={`/portfolio/${p.slug}`} className="card card-hover overflow-hidden group">
                  <div className="aspect-video overflow-hidden"><img src={p.image} alt={p.title} loading="lazy" className="h-full w-full object-cover group-hover:scale-105 transition" /></div>
                  <div className="p-4"><h3 className="font-semibold">{p.title}</h3></div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
