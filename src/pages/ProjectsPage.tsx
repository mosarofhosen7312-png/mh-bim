import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Maximize2, Lock } from 'lucide-react';
import { useSiteData } from '../context/SiteContext';
import { SeoHead } from '../components/SeoHead';
import { ResilientImage } from '../components/ResilientImage';
import { ProjectLightboxModal } from '../components/ProjectLightboxModal';
import type { BimProject, ProjectCategory } from '../types/site';

const CATEGORIES: ('All' | ProjectCategory)[] = [
  'All',
  'HVAC',
  'Mechanical',
  'Plumbing',
  'MEP Coordination',
  'BIM Modelling',
  'Shop Drawings',
];

export const ProjectsPage: React.FC = () => {
  const { siteData } = useSiteData();
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All');
  const [activeProject, setActiveProject] = useState<BimProject | null>(null);

  const projects = siteData?.projects ?? [];
  const filtered =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <>
      <SeoHead
        title="Projects & Portfolio — MH BIM Technology | Demonstration BIM Models"
        description="Explore MH BIM Technology's HVAC, Mechanical, Plumbing, MEP Coordination, BIM Modelling, and Shop Drawing demonstration gallery."
      />

      <section className="bg-engineering-grid border-b border-white/[0.08] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="font-heading text-xs font-semibold tracking-[0.22em] text-[#C9A34A]">
                PROJECTS &amp; PORTFOLIO
              </p>
              <h1 className="mt-3 max-w-3xl font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl [text-wrap:balance]">
                BIM Coordination &amp; MEP Modelling Showcase.
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A6A6A6]">
                Below are demonstration projects prepared to illustrate our modelling standards,
                software deliverables, and shop drawing clarity. Authorized client projects can be
                added and managed anytime via the Admin Console.
              </p>
            </div>

            <Link
              to="/admin"
              className="inline-flex min-h-[42px] items-center gap-2 self-start rounded-md border border-white/15 bg-[#181A1F] px-4 py-2 font-heading text-xs font-semibold text-[#F5F5F2] whitespace-nowrap hover:border-[#C9A34A] hover:text-[#C9A34A]"
            >
              <Lock className="h-3.5 w-3.5 text-[#C9A34A]" aria-hidden="true" />
              <span>Manage Projects (Admin)</span>
            </Link>
          </div>

          {/* Category Filters */}
          <div
            className="mt-8 flex flex-wrap items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#16181D] p-1.5"
            role="group"
            aria-label="Filter projects by category"
          >
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[38px] rounded-md px-3.5 py-1.5 font-heading text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#C9A34A] text-[#101114]'
                      : 'text-[#A6A6A6] hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="bg-[#101114] py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {filtered.length === 0 ? (
            <div className="rounded-xl border border-white/[0.08] bg-[#16181D] p-12 text-center">
              <p className="font-heading text-lg font-bold text-white">
                No projects currently listed under {selectedCategory}
              </p>
              <button
                type="button"
                onClick={() => setSelectedCategory('All')}
                className="mt-4 inline-flex min-h-[40px] items-center rounded-md bg-[#C9A34A] px-4 py-2 font-heading text-xs font-semibold text-[#101114] cursor-pointer"
              >
                Show All Categories
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((project) => (
                <article
                  key={project.id}
                  className="group flex flex-col overflow-hidden rounded-xl border border-white/[0.09] bg-[#16181D] transition-colors hover:border-[#C9A34A]/50"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-white/[0.07] bg-[#101114]">
                    <ResilientImage
                      src={project.gallery[0]?.url || ''}
                      alt={project.gallery[0]?.alt || project.title}
                      fallbackTitle={project.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      aria-label={`Open gallery lightbox for ${project.title}`}
                      className="absolute bottom-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/20 bg-[#101114]/85 text-white opacity-90 transition-colors hover:border-[#C9A34A] hover:text-[#C9A34A] cursor-pointer"
                    >
                      <Maximize2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="text-xs font-medium text-[#C9A34A]">
                        {project.category}
                        {project.isDemonstration && ' · Demonstration Project'}
                      </p>
                      <h2 className="mt-2 font-heading text-lg font-bold text-white">
                        {project.title}
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-[#A6A6A6]">
                        {project.shortDescription}
                      </p>

                      <div className="mt-4 space-y-1.5 border-t border-white/[0.06] pt-3.5 text-xs text-[#A6A6A6]">
                        <p>
                          <span className="font-semibold text-[#F5F5F2]">Scope:</span>{' '}
                          {project.scope}
                        </p>
                        <p>
                          <span className="font-semibold text-[#F5F5F2]">Software:</span>{' '}
                          {project.softwareUsed.join(' · ')}
                        </p>
                        {project.deliverables.length > 0 && (
                          <p>
                            <span className="font-semibold text-[#F5F5F2]">Deliverables:</span>{' '}
                            {project.deliverables.join(' · ')}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-white/[0.07] pt-4">
                      <span className="text-xs text-[#A6A6A6]">
                        {project.gallery.length} image{project.gallery.length === 1 ? '' : 's'}
                      </span>
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-[#272B32] px-4 py-2 font-heading text-xs font-semibold text-white transition-colors hover:bg-[#C9A34A] hover:text-[#101114] cursor-pointer"
                      >
                        <span>View Details</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <ProjectLightboxModal project={activeProject} onClose={() => setActiveProject(null)} />
    </>
  );
};
