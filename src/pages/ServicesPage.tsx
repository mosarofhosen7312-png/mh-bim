import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Layers } from 'lucide-react';
import { useSiteData } from '../context/SiteContext';
import { SeoHead } from '../components/SeoHead';
import { ResilientImage } from '../components/ResilientImage';

export const ServicesPage: React.FC = () => {
  const { siteData } = useSiteData();
  const location = useLocation();
  const services = siteData?.services ?? [];

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.slice(1);
      const target = document.getElementById(id);
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 80);
      }
    }
  }, [location.hash, services.length]);

  return (
    <>
      <SeoHead
        title="BIM & MEP Services — MH BIM Technology | HVAC, Mechanical & Plumbing BIM"
        description="Explore MH BIM Technology services: HVAC BIM Modelling, Mechanical BIM, Plumbing BIM, MEP Coordination, Revit Family Creation, HVAC Shop Drawings, and BIM Documentation."
      />

      {/* Page Hero */}
      <section className="bg-engineering-grid border-b border-white/[0.08] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-heading text-xs font-semibold tracking-[0.22em] text-[#C9A34A]">
            OUR SERVICES
          </p>
          <h1 className="mt-3 max-w-3xl font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl [text-wrap:balance]">
            Technical BIM &amp; MEP Digital Modelling Services.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A6A6A6]">
            Focused engineering deliverables authored in Autodesk Revit, AutoCAD, and Navisworks
            Manage for MEP consultants, contractors, and international construction teams.
          </p>

          {/* Quick Jump Index */}
          <div className="mt-8 flex flex-wrap gap-2">
            {services.map((srv) => (
              <a
                key={srv.id}
                href={`#${srv.slug}`}
                className="inline-flex min-h-[38px] items-center rounded-md border border-white/10 bg-[#181A1F] px-3.5 py-1.5 text-xs font-medium text-[#F5F5F2] transition-colors hover:border-[#C9A34A] hover:text-[#C9A34A]"
              >
                {srv.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Service Sections */}
      <section className="bg-[#101114] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
          {services.map((service, index) => (
            <article
              key={service.id}
              id={service.slug}
              className="scroll-mt-24 overflow-hidden rounded-2xl border border-white/[0.09] bg-[#16181D]"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Visual */}
                <div className="lg:col-span-5 border-b border-white/[0.08] lg:border-b-0 lg:border-r bg-[#101114]">
                  <div className="aspect-[4/3] h-full w-full overflow-hidden">
                    <ResilientImage
                      src={service.image}
                      alt={service.imageAlt}
                      fallbackTitle={service.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>

                {/* Technical Detail */}
                <div className="p-6 sm:p-8 lg:col-span-7">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-heading text-xs font-bold tracking-wider text-[#C9A34A]">
                      SERVICE {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="text-xs text-[#A6A6A6]">
                      Software: {service.software.join(' · ')}
                    </span>
                  </div>

                  <h2 className="mt-2 font-heading text-2xl font-bold text-white sm:text-3xl">
                    {service.title}
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-[#F5F5F2]/85 sm:text-base">
                    {service.overview}
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div className="rounded-lg border border-white/[0.07] bg-[#101114] p-4">
                      <h3 className="font-heading text-xs font-semibold tracking-wider text-[#C9A34A] uppercase">
                        Scope of Work
                      </h3>
                      <ul className="mt-3 space-y-2">
                        {service.scopeOfWork.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-xs leading-relaxed text-[#A6A6A6]">
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C9A34A]" aria-hidden="true" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-lg border border-white/[0.07] bg-[#101114] p-4">
                      <h3 className="font-heading text-xs font-semibold tracking-wider text-[#C9A34A] uppercase">
                        Deliverables
                      </h3>
                      <ul className="mt-3 space-y-2">
                        {service.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-xs leading-relaxed text-[#F5F5F2]">
                            <Layers className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C9A34A]" aria-hidden="true" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-col gap-4 border-t border-white/[0.08] pt-5 sm:flex-row sm:items-center sm:justify-between">
                    <div className="text-xs text-[#A6A6A6]">
                      <span className="font-semibold text-[#F5F5F2]">Suitable Clients:</span>{' '}
                      {service.suitableClients.join(' · ')}
                    </div>

                    <Link
                      to={`/quote?service=${encodeURIComponent(service.title)}`}
                      className="inline-flex min-h-[42px] items-center justify-center gap-2 self-start rounded-md bg-[#C9A34A] px-5 py-2 font-heading text-xs font-semibold text-[#101114] whitespace-nowrap transition-colors hover:bg-[#d6b35f] sm:self-auto"
                    >
                      <span>Project Enquiry</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
};
