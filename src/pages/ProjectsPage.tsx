import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Info, X } from 'lucide-react';
import { SeoHead } from '../components/SeoHead.tsx';
import { SiteImage } from '../components/SiteImage.tsx';
import { useSite } from '../context/SiteContext.tsx';
import { PROJECT_CATEGORIES } from '../data/catalog.ts';
import type { ProjectItem } from '../types/site.ts';

export function ProjectsPage() {
  const { projects } = useSite();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filtered =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <div className="bg-white">
      <SeoHead
        title="Our Projects & Portfolio | Khurram Mirza E-Commerce & Digital Solutions"
        description="Explore sample E-Commerce storefronts, Amazon Private Label frameworks, Shopify development blueprints, and international marketplace projects."
      />

      <section className="bg-navy-950 text-white py-16 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-xs font-semibold text-blue-400">Portfolio &amp; Showcase</p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Our Projects &amp; Marketplace Blueprints
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl">
            Representative sample projects demonstrating our execution across Amazon, Shopify,
            Alibaba B2B, Etsy, eBay, Digital Marketing, and Brand Development.
          </p>
        </div>
      </section>

      <section className="py-14 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="bg-white border border-slate-200 rounded-xl p-4 flex items-start gap-3 text-xs sm:text-sm text-slate-600">
            <Info className="w-4 h-4 text-blue-700 mt-0.5 shrink-0" aria-hidden="true" />
            <span>
              <strong>Portfolio Transparency:</strong> Items marked as Sample Showcase serve as
              illustrative capability blueprints rather than fabricated client revenue claims.
              Administrators can add, edit, or publish verified live projects anytime from the{' '}
              <Link to="/admin" className="text-blue-700 font-semibold hover:underline">
                Admin Dashboard
              </Link>
              .
            </span>
          </div>

          {/* Category Filter Bar */}
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter projects by category">
            {PROJECT_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-navy-950 text-white'
                    : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-12 text-center space-y-3">
              <p className="font-display text-lg font-bold text-navy-950">
                No projects listed in “{selectedCategory}” yet
              </p>
              <p className="text-sm text-slate-600">
                Select another category or add a project for this discipline in the Admin Portal.
              </p>
              <button
                type="button"
                onClick={() => setSelectedCategory('All')}
                className="px-4 py-2 text-xs font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800"
              >
                Show All Categories
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((project) => (
                <article
                  key={project.id}
                  className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                      <SiteImage
                        src={project.imageUrl}
                        alt={project.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-6 space-y-2.5">
                      <div className="text-xs text-slate-500 flex flex-wrap items-center gap-2">
                        <span className="font-semibold text-blue-700">{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.platform}</span>
                        {project.isSample && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>Sample Showcase</span>
                          </>
                        )}
                      </div>
                      <h2 className="font-display text-lg font-bold text-navy-950">
                        {project.title}
                      </h2>
                      <p className="text-sm text-slate-600 leading-relaxed">{project.description}</p>
                    </div>
                  </div>
                  <div className="px-6 pb-6 pt-2">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-navy-950 hover:bg-navy-800 rounded-lg transition-colors"
                    >
                      <span>View Project</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {activeProject && (
        <div
          className="fixed inset-0 z-50 bg-navy-950/70 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <div className="bg-white border border-slate-200 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto overflow-x-hidden">
            <div className="aspect-[16/9] bg-slate-100 relative">
              <SiteImage
                src={activeProject.imageUrl}
                alt={activeProject.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="absolute top-4 right-4 p-2 rounded-lg bg-white/90 text-navy-950 hover:bg-white shadow"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 sm:p-8 space-y-5">
              <div className="text-xs text-slate-500 flex flex-wrap items-center gap-2">
                <span className="font-semibold text-blue-700">{activeProject.category}</span>
                <span aria-hidden="true">·</span>
                <span>{activeProject.platform}</span>
                {activeProject.isSample && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>Sample Showcase</span>
                  </>
                )}
              </div>
              <h2 id="project-modal-title" className="font-display text-2xl font-bold text-navy-950">
                {activeProject.title}
              </h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {activeProject.details}
              </p>
              {activeProject.scope.length > 0 && (
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-5 space-y-3">
                  <h3 className="font-display text-sm font-bold text-navy-950">Execution Scope</h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-slate-700">
                    {activeProject.scope.map((s) => (
                      <li key={s} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-blue-700 mt-0.5 shrink-0" aria-hidden="true" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="pt-3 border-t border-slate-200 flex flex-wrap items-center gap-3">
                <Link
                  to={`/contact?service=${encodeURIComponent(activeProject.category)}`}
                  onClick={() => setActiveProject(null)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors"
                >
                  <span>Request Similar Project</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
