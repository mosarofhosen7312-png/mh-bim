import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Download, Target, Eye, Compass, ShieldCheck, Globe2, User } from 'lucide-react';
import { useSiteData } from '../context/SiteContext';
import { SeoHead } from '../components/SeoHead';
import { ResilientImage } from '../components/ResilientImage';

const CORE_VALUES = [
  {
    title: 'Engineering Precision',
    detail: 'Every duct, pipe, and equipment family is authored to accurate dimensions, elevations, and system clearances.',
  },
  {
    title: 'Constructibility First',
    detail: 'We model with installation, hanger spacing, valve access, and maintenance clearances in mind.',
  },
  {
    title: 'Transparent Communication',
    detail: 'Honest scope commitments, clear clash documentation, and reliable milestone delivery.',
  },
  {
    title: 'Continuous Technical Rigor',
    detail: 'Disciplined QA/QC checklists across Revit templates, worksharing, and Navisworks coordination.',
  },
];

const TARGET_MARKETS = [
  'India',
  'United Kingdom',
  'United States',
  'United Arab Emirates',
  'Saudi Arabia',
  'Qatar',
  'Australia',
  'International Engineering Markets',
];

const TARGET_CLIENTS = [
  'MEP Consultants',
  'Mechanical Contractors',
  'HVAC Contractors',
  'Architects',
  'Structural Engineering Firms',
  'Construction Companies',
  'BIM Consultants',
  'International Engineering Companies',
];

export const AboutPage: React.FC = () => {
  const { siteData } = useSiteData();
  const company = siteData?.company;

  return (
    <>
      <SeoHead
        title="About Us — MH BIM Technology | BIM Engineering & MEP Digital Modelling"
        description="Learn about MH BIM Technology, a remote-first BIM engineering and MEP digital modelling company based in India serving domestic and international clients."
      />

      {/* Page Header */}
      <section className="bg-engineering-grid border-b border-white/[0.08] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-heading text-xs font-semibold tracking-[0.22em] text-[#C9A34A]">
            ABOUT MH BIM TECHNOLOGY
          </p>
          <h1 className="mt-3 max-w-3xl font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl [text-wrap:balance]">
            Digital Engineering Built on Accuracy, Coordination, and Clarity.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A6A6A6]">
            {company?.tagline || 'NEXT-LEVEL DIGITAL ENGINEERING'} ·{' '}
            {company?.brandStatement || 'DESIGN • MODEL • INNOVATE • AUTOMATION'}
          </p>
        </div>
      </section>

      {/* Company Overview & Our Story */}
      <section className="border-b border-white/[0.08] bg-[#131519] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-6">
              <div>
                <h2 className="font-heading text-2xl font-bold text-white">Company Overview</h2>
                <p className="mt-3 text-sm leading-relaxed text-[#A6A6A6] sm:text-base">
                  MH BIM Technology is a remote-first BIM engineering and MEP digital modelling
                  practice based in India. We specialize in Mechanical BIM, HVAC BIM Modelling,
                  Plumbing BIM Modelling, MEP Coordination, Revit Modelling, HVAC Shop Drawings,
                  BIM Documentation, and Revit Family Creation.
                </p>
              </div>

              <div>
                <h2 className="font-heading text-2xl font-bold text-white">Our Story</h2>
                <p className="mt-3 text-sm leading-relaxed text-[#A6A6A6] sm:text-base">
                  Modern construction teams frequently lose time on site due to fragmented 2D
                  drawings, unresolved trade clashes, and incomplete equipment schedules. MH BIM
                  Technology was established to bridge the gap between engineering design intent and
                  field installation—delivering clean, coordinated digital models through structured
                  remote workflows.
                </p>
              </div>

              <div className="pt-2">
                <a
                  href="/api/company-profile"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#C9A34A]/50 bg-[#C9A34A]/10 px-5 py-2.5 font-heading text-xs font-semibold text-[#C9A34A] transition-colors hover:bg-[#C9A34A] hover:text-[#101114]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Company Profile</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[300px] overflow-hidden rounded-xl border border-white/10 bg-[#181A1F]">
                <ResilientImage
                  src={
                    company?.introImage ||
                    '/src/assets/images/about_digital_engineering_1797067370645.jpg'
                  }
                  alt="MH BIM Technology digital engineering studio setup"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="border-b border-white/[0.08] bg-[#101114] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-white/[0.09] bg-[#16181D] p-7">
              <div className="flex h-10 w-10 items-center justify-center rounded-md border border-[#C9A34A]/35 bg-[#C9A34A]/10 text-[#C9A34A]">
                <Target className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-heading text-xl font-bold text-white">Our Mission</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#A6A6A6]">
                To provide dependable, accurate, and constructible BIM and MEP digital modelling
                services that empower engineering consultants, contractors, and architects to build
                with fewer site conflicts and clearer technical documentation.
              </p>
            </div>

            <div className="rounded-xl border border-white/[0.09] bg-[#16181D] p-7">
              <div className="flex h-10 w-10 items-center justify-center rounded-md border border-[#C9A34A]/35 bg-[#C9A34A]/10 text-[#C9A34A]">
                <Eye className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-heading text-xl font-bold text-white">Our Vision</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#A6A6A6]">
                To be a trusted international digital engineering partner recognized for disciplined
                MEP BIM coordination, responsive remote collaboration, and continuous innovation in
                building information modelling.
              </p>
            </div>
          </div>

          {/* Core Values */}
          <div className="mt-12">
            <h2 className="font-heading text-2xl font-bold text-white">Core Values</h2>
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {CORE_VALUES.map((val) => (
                <div
                  key={val.title}
                  className="rounded-xl border border-white/[0.08] bg-[#16181D] p-5"
                >
                  <h3 className="font-heading text-base font-bold text-[#C9A34A]">{val.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A6A6A6]">{val.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Engineering Approach & BIM Expertise */}
      <section className="border-b border-white/[0.08] bg-[#131519] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="rounded-xl border border-white/[0.08] bg-[#181A1F] p-7">
              <div className="flex items-center gap-2.5 text-[#C9A34A]">
                <Compass className="h-5 w-5" aria-hidden="true" />
                <h2 className="font-heading text-xl font-bold text-white">Engineering Approach</h2>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#A6A6A6]">
                Every project begins with a thorough review of client CAD drawings, architectural
                backgrounds, mechanical equipment schedules, and BIM Execution Plan parameters. Models
                are built using structured Revit worksets, consistent parameter naming, and
                progressive Navisworks clash checks prior to sheet extraction.
              </p>
              <div className="mt-5 border-t border-white/[0.08] pt-4">
                <p className="font-heading text-xs font-semibold tracking-wider text-white uppercase">
                  Who We Support
                </p>
                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {TARGET_CLIENTS.map((client) => (
                    <div key={client} className="flex items-center gap-2 text-xs text-[#F5F5F2]">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#C9A34A] shrink-0" aria-hidden="true" />
                      <span>{client}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-white/[0.08] bg-[#181A1F] p-7">
              <div className="flex items-center gap-2.5 text-[#C9A34A]">
                <Globe2 className="h-5 w-5" aria-hidden="true" />
                <h2 className="font-heading text-xl font-bold text-white">
                  BIM Expertise &amp; Global Delivery
                </h2>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#A6A6A6]">
                Operating remotely from India, MH BIM Technology aligns with regional drafting
                conventions, metric and imperial units, and international coordination schedules across
                key global construction markets:
              </p>
              <div className="mt-5 grid grid-cols-2 gap-2.5 text-sm text-[#F5F5F2]">
                {TARGET_MARKETS.map((market) => (
                  <div
                    key={market}
                    className="rounded-md border border-white/[0.07] bg-[#101114] px-3 py-2 text-xs font-medium"
                  >
                    {market}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Placeholder Section + CTA */}
      <section className="bg-[#101114] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="rounded-xl border border-white/[0.09] bg-[#16181D] p-6 sm:p-8 lg:col-span-7">
              <p className="font-heading text-xs font-semibold tracking-[0.2em] text-[#C9A34A]">
                LEADERSHIP PROFILE
              </p>
              <div className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-start">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg border border-[#C9A34A]/35 bg-[#272B32] text-[#C9A34A]">
                  <User className="h-8 w-8" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-heading text-xl font-bold text-white">
                    {company?.leadershipName || '[FOUNDER / PRINCIPAL BIM LEAD PLACEHOLDER]'}
                  </h2>
                  <p className="mt-1 text-xs font-semibold text-[#C9A34A]">
                    {company?.leadershipRole || 'Principal BIM & MEP Engineering Lead'}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#A6A6A6]">
                    {company?.leadershipBio ||
                      'Placeholder leadership profile. Update this bio via the Owner Admin Console.'}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-[#C9A34A]/30 bg-[#16181D] p-6 sm:p-8 lg:col-span-5">
              <h2 className="font-heading text-2xl font-bold text-white">
                Partner with our BIM team.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#A6A6A6]">
                Share your drawings, target LOD, and project timeline to discuss how MH BIM
                Technology can support your next build.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/quote"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#C9A34A] px-5 py-2.5 font-heading text-xs font-semibold text-[#101114] hover:bg-[#d6b35f]"
                >
                  <span>Request a Quote</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex min-h-[44px] items-center rounded-md border border-white/15 px-5 py-2.5 font-heading text-xs font-semibold text-white hover:border-[#C9A34A]"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
