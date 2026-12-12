import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Download,
  CheckCircle2,
  Layers,
  Cpu,
  MessageSquare,
  Globe2,
  FileText,
  Users,
} from 'lucide-react';
import { useSiteData } from '../context/SiteContext';
import { SeoHead } from '../components/SeoHead';
import { ResilientImage } from '../components/ResilientImage';
import { ProjectLightboxModal } from '../components/ProjectLightboxModal';
import type { BimProject, ProjectCategory } from '../types/site';

const FILTER_CATEGORIES: ('All' | ProjectCategory)[] = [
  'All',
  'HVAC',
  'Mechanical',
  'Plumbing',
  'MEP Coordination',
  'BIM Modelling',
  'Shop Drawings',
];

const WHY_CHOOSE_US = [
  {
    title: 'Quality-Focused BIM Modelling',
    description:
      'Disciplined Revit modelling aligned with project BIM Execution Plans, naming conventions, and level-of-development standards.',
    icon: CheckCircle2,
  },
  {
    title: 'Detailed Engineering Coordination',
    description:
      'Thorough multi-discipline clash review across HVAC, mechanical, plumbing, electrical, and structural interfaces before site execution.',
    icon: Layers,
  },
  {
    title: 'Reliable Project Communication',
    description:
      'Clear status updates, structured clash viewpoints, and organized RFI logs so project engineers stay aligned at every milestone.',
    icon: MessageSquare,
  },
  {
    title: 'Flexible Remote Collaboration',
    description:
      'Remote-first engineering workflows from India supporting consultants and contractors across time zones in the UK, USA, Middle East, and APAC.',
    icon: Globe2,
  },
  {
    title: 'Structured Documentation',
    description:
      'Clean drawing sheets, double-line shop drawings, and Excel-backed schedules extracted directly from coordinated Revit models.',
    icon: FileText,
  },
  {
    title: 'Client-Focused Delivery',
    description:
      'Tailored modelling scopes built around the practical construction needs of mechanical contractors, HVAC teams, and consultants.',
    icon: Users,
  },
];

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Client Enquiry',
    detail:
      'Share your project scope, target LOD, software preferences, and schedule through our quote intake or direct consultation.',
  },
  {
    step: '02',
    title: 'Drawing and Requirement Review',
    detail:
      'We audit input CAD/PDF/Revit files, verify project templates and standards, and confirm deliverables and turnaround milestones.',
  },
  {
    step: '03',
    title: 'BIM Modelling',
    detail:
      'Our MEP and BIM engineers author parametric Revit models, equipment families, sloped piping, and ductwork layouts.',
  },
  {
    step: '04',
    title: 'Coordination and Quality Checking',
    detail:
      'Multi-trade Navisworks clash detection, internal QA/QC model audits, and resolution of spatial conflicts prior to release.',
  },
  {
    step: '05',
    title: 'Final Project Delivery',
    detail:
      'Delivery of native Revit files, Navisworks packages, shop drawings, schedules, and structured BIM documentation.',
  },
];

export const HomePage: React.FC = () => {
  const { siteData } = useSiteData();
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All');
  const [activeProject, setActiveProject] = useState<BimProject | null>(null);

  const company = siteData?.company;
  const services = siteData?.services ?? [];
  const projects = siteData?.projects ?? [];
  const software = siteData?.software ?? [];

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <>
      <SeoHead
        title="MH BIM Technology — Engineering the Future Through BIM"
        description="MH BIM Technology provides HVAC, Mechanical, Plumbing BIM modelling, MEP coordination, Revit families, and HVAC shop drawings for India and international clients."
      />

      {/* SECTION 1: HERO BANNER */}
      <section className="relative overflow-hidden border-b border-white/[0.08] bg-[#101114]">
        <div className="absolute inset-0">
          <ResilientImage
            src={company?.heroImage || '/src/assets/images/hero_bim_architecture_1797067367967.jpg'}
            alt="Architectural BIM digital twin showing coordinated MEP ductwork and structural frame"
            className="h-full w-full object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#101114] via-[#101114]/88 to-[#101114]/65" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#101114] via-transparent to-[#101114]/50" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-36">
          <div className="max-w-3xl animate-fade-up">
            <p className="font-heading text-xs font-semibold tracking-[0.24em] text-[#C9A34A] sm:text-sm">
              {company?.tagline || 'NEXT-LEVEL DIGITAL ENGINEERING'}
            </p>

            <h1 className="mt-4 font-heading text-[clamp(2.25rem,4.6vw,4rem)] font-extrabold leading-[1.08] tracking-tight text-white [text-wrap:balance]">
              {company?.heroHeadline || 'ENGINEERING THE FUTURE THROUGH BIM.'}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#F5F5F2]/85 sm:text-lg">
              {company?.heroSubheadline ||
                'Intelligent BIM solutions for smarter buildings, better coordination and more efficient project delivery.'}
            </p>

            <p className="mt-6 font-heading text-xs font-semibold tracking-[0.24em] text-[#A6A6A6]">
              {company?.brandStatement || 'DESIGN • MODEL • INNOVATE • AUTOMATION'}
            </p>

            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <Link
                to="/services"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md border border-white/25 bg-[#272B32]/75 px-6 py-3 font-heading text-sm font-semibold text-white whitespace-nowrap transition-colors hover:border-[#C9A34A] hover:bg-[#272B32]"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="h-4 w-4 text-[#C9A34A]" aria-hidden="true" />
              </Link>

              <Link
                to="/quote"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md bg-[#C9A34A] px-6 py-3 font-heading text-sm font-semibold text-[#101114] whitespace-nowrap transition-colors hover:bg-[#d6b35f]"
              >
                <span>Request a Quote</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: COMPANY INTRODUCTION */}
      <section className="border-b border-white/[0.08] bg-[#131519] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="font-heading text-xs font-semibold tracking-[0.2em] text-[#C9A34A]">
                COMPANY INTRODUCTION
              </p>
              <h2 className="mt-3 font-heading text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl [text-wrap:balance]">
                {company?.introHeading || 'BUILDING THE FUTURE WITH DIGITAL ENGINEERING.'}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#A6A6A6]">
                {company?.introDescription ||
                  'MH BIM Technology is a remote-first BIM engineering and MEP digital modelling company based in India, supporting international engineering firms, MEP consultants, HVAC contractors, and architects.'}
              </p>

              <div className="mt-6 border-t border-white/[0.08] pt-5 text-xs leading-relaxed text-[#A6A6A6]">
                <span className="font-semibold text-[#F5F5F2]">Target Markets:</span> India · United
                Kingdom · United States · UAE · Saudi Arabia · Qatar · Australia · International
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Link
                  to="/about"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#C9A34A]/50 bg-[#C9A34A]/10 px-5 py-2.5 font-heading text-xs font-semibold text-[#C9A34A] transition-colors hover:bg-[#C9A34A] hover:text-[#101114]"
                >
                  <span>Learn About Us</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>

                <a
                  href="/api/company-profile"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-white/15 bg-[#272B32]/50 px-5 py-2.5 font-heading text-xs font-semibold text-white transition-colors hover:border-white/30"
                >
                  <Download className="h-3.5 w-3.5 text-[#C9A34A]" aria-hidden="true" />
                  <span>Download Company Profile</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[280px] overflow-hidden rounded-xl border border-white/10 bg-[#181A1F]">
                <ResilientImage
                  src={
                    company?.introImage ||
                    '/src/assets/images/about_digital_engineering_1797067370645.jpg'
                  }
                  alt="MH BIM Technology engineering workstation displaying Revit MEP model"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: OUR SERVICES */}
      <section className="bg-engineering-grid border-b border-white/[0.08] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="font-heading text-xs font-semibold tracking-[0.2em] text-[#C9A34A]">
                OUR SERVICES
              </p>
              <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl [text-wrap:balance]">
                Specialized BIM &amp; MEP Engineering Capabilities.
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 font-heading text-xs font-semibold text-[#C9A34A] hover:underline whitespace-nowrap"
            >
              <span>View All Service Specifications</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <article
                key={service.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-white/[0.09] bg-[#16181D] transition-colors duration-200 hover:border-[#C9A34A]/50"
              >
                <div className="aspect-[4/3] w-full overflow-hidden border-b border-white/[0.07] bg-[#101114]">
                  <ResilientImage
                    src={service.image}
                    alt={service.imageAlt}
                    fallbackTitle={service.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="font-heading text-xs font-semibold text-[#C9A34A]">
                      {String(index + 1).padStart(2, '0')}.
                    </p>
                    <h3 className="mt-1.5 font-heading text-base font-bold text-white">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#A6A6A6]">
                      {service.shortDescription}
                    </p>
                  </div>
                  <div className="mt-5 border-t border-white/[0.07] pt-3.5">
                    <Link
                      to={`/services#${service.slug}`}
                      className="inline-flex items-center gap-1.5 font-heading text-xs font-semibold text-[#F5F5F2] transition-colors hover:text-[#C9A34A]"
                    >
                      <span>Learn More</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: FEATURED PROJECTS */}
      <section className="border-b border-white/[0.08] bg-[#101114] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-heading text-xs font-semibold tracking-[0.2em] text-[#C9A34A]">
                FEATURED PROJECTS
              </p>
              <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl [text-wrap:balance]">
                BIM &amp; MEP Demonstration Portfolio.
              </h2>
              <p className="mt-2 text-sm text-[#A6A6A6]">
                Sample projects demonstrating our Revit modelling, MEP coordination, and shop
                drawing workflows until client-authorized case studies are published.
              </p>
            </div>

            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 font-heading text-xs font-semibold text-[#C9A34A] hover:underline whitespace-nowrap"
            >
              <span>Open Full Portfolio Page</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          {/* Filter Bar */}
          <div
            className="mt-8 flex flex-wrap items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#16181D] p-1.5"
            role="group"
            aria-label="Filter featured projects"
          >
            {FILTER_CATEGORIES.map((category) => {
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

          {/* Project Cards */}
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="flex flex-col overflow-hidden rounded-xl border border-white/[0.09] bg-[#16181D] transition-colors hover:border-[#C9A34A]/45"
              >
                <div className="aspect-[4/3] w-full overflow-hidden border-b border-white/[0.07] bg-[#101114]">
                  <ResilientImage
                    src={project.gallery[0]?.url || ''}
                    alt={project.gallery[0]?.alt || project.title}
                    fallbackTitle={project.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-xs font-medium text-[#C9A34A]">
                      {project.category}
                      {project.isDemonstration && ' · Demonstration Project'}
                    </p>
                    <h3 className="mt-2 font-heading text-lg font-bold text-white">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#A6A6A6]">
                      {project.shortDescription}
                    </p>
                    <div className="mt-4 space-y-1 text-xs text-[#A6A6A6]">
                      <p>
                        <span className="font-semibold text-[#F5F5F2]">Scope:</span> {project.scope}
                      </p>
                      <p>
                        <span className="font-semibold text-[#F5F5F2]">Software:</span>{' '}
                        {project.softwareUsed.join(' · ')}
                      </p>
                    </div>
                  </div>
                  <div className="mt-5 border-t border-white/[0.07] pt-4">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-white/15 bg-[#272B32]/50 px-4 py-2 font-heading text-xs font-semibold text-white transition-colors hover:border-[#C9A34A] hover:text-[#C9A34A] cursor-pointer"
                    >
                      <span>View Details</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: WHY CHOOSE US */}
      <section className="border-b border-white/[0.08] bg-[#131519] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-heading text-xs font-semibold tracking-[0.2em] text-[#C9A34A]">
              WHY CHOOSE US
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl [text-wrap:balance]">
              Engineering discipline built for remote global collaboration.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_US.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-white/[0.08] bg-[#181A1F] p-6"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-md border border-[#C9A34A]/35 bg-[#C9A34A]/10 text-[#C9A34A]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-heading text-base font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A6A6A6]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 6: OUR BIM WORKFLOW */}
      <section className="border-b border-white/[0.08] bg-[#101114] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-heading text-xs font-semibold tracking-[0.2em] text-[#C9A34A]">
              OUR BIM WORKFLOW
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl [text-wrap:balance]">
              A structured five-step digital engineering pipeline.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-5">
            {WORKFLOW_STEPS.map((wf) => (
              <div
                key={wf.step}
                className="flex flex-col justify-between rounded-xl border border-white/[0.09] bg-[#16181D] p-5"
              >
                <div>
                  <span className="font-heading text-lg font-extrabold text-[#C9A34A]">
                    {wf.step}.
                  </span>
                  <h3 className="mt-2.5 font-heading text-base font-bold text-white">
                    {wf.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A6A6A6]">
                    {wf.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: SOFTWARE AND TECHNOLOGY */}
      <section className="border-b border-white/[0.08] bg-[#131519] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="font-heading text-xs font-semibold tracking-[0.2em] text-[#C9A34A]">
                SOFTWARE AND TECHNOLOGY
              </p>
              <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl [text-wrap:balance]">
                Core engineering tools we work with.
              </h2>
              <p className="mt-2 text-sm text-[#A6A6A6]">
                Software capabilities listed below reflect our team&apos;s modelling tools and can
                be updated by the site administrator.
              </p>
            </div>
            <Link
              to="/technology"
              className="inline-flex items-center gap-1.5 font-heading text-xs font-semibold text-[#C9A34A] hover:underline whitespace-nowrap"
            >
              <span>Explore BIM Technology</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {software.map((tool) => (
              <div
                key={tool.id}
                className="rounded-xl border border-white/[0.08] bg-[#181A1F] p-5"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-md border border-[#C9A34A]/30 bg-[#C9A34A]/10 text-[#C9A34A]">
                  <Cpu className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-heading text-sm font-bold text-white">{tool.name}</h3>
                <p className="mt-1 text-xs font-medium text-[#C9A34A]">{tool.role}</p>
                <p className="mt-2.5 text-xs leading-relaxed text-[#A6A6A6]">
                  {tool.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: CALL TO ACTION */}
      <section className="bg-engineering-grid py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-[#C9A34A]/30 bg-[#16181D]/95 p-8 sm:p-12 lg:p-14">
            <p className="font-heading text-xs font-semibold tracking-[0.22em] text-[#C9A34A]">
              READY TO COLLABORATE
            </p>
            <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
              LET&apos;S BUILD SOMETHING BETTER.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#A6A6A6]">
              Have a BIM project in mind? Share your requirements with our team.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3.5 sm:flex-row">
              <Link
                to="/quote"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md bg-[#C9A34A] px-7 py-3 font-heading text-sm font-semibold text-[#101114] transition-colors hover:bg-[#d6b35f]"
              >
                <span>Start Your Project</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex min-h-[48px] items-center justify-center rounded-md border border-white/20 bg-[#272B32]/60 px-7 py-3 font-heading text-sm font-semibold text-white transition-colors hover:border-[#C9A34A]"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ProjectLightboxModal project={activeProject} onClose={() => setActiveProject(null)} />
    </>
  );
};
