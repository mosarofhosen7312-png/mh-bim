import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Layers,
  GitBranch,
  Wind,
  AlertTriangle,
  CheckSquare,
  FileCode2,
  ShieldCheck,
  Cpu,
} from 'lucide-react';
import { useSiteData } from '../context/SiteContext';
import { SeoHead } from '../components/SeoHead';
import { ResilientImage } from '../components/ResilientImage';

const LOD_LEVELS = [
  {
    lod: 'LOD 100',
    title: 'Conceptual Massing',
    detail: 'Overall building volume, area, height, and orientation used during early feasibility studies.',
  },
  {
    lod: 'LOD 200',
    title: 'Approximate Geometry',
    detail: 'Generic system placeholders showing approximate size, shape, and general routing zones.',
  },
  {
    lod: 'LOD 300',
    title: 'Precise Design Intent',
    detail: 'Specific dimensions, elevations, and equipment locations sufficient for permit and design coordination.',
  },
  {
    lod: 'LOD 350',
    title: 'Inter-Trade Coordination',
    detail: 'Interface geometry including supports, hangers, access clearances, and clash detection across disciplines.',
  },
  {
    lod: 'LOD 400',
    title: 'Fabrication & Shop Ready',
    detail: 'Constructible detailing, ductwork spools, flanged manifolds, hanger points, and installation shop drawings.',
  },
  {
    lod: 'LOD 500',
    title: 'As-Built Operations',
    detail: 'Field-verified as-built BIM models updated from site redlines for facility handover and maintenance.',
  },
];

const TECH_PILLARS = [
  {
    icon: Layers,
    title: '1. What BIM Means',
    body: 'Building Information Modelling (BIM) is a structured digital process that creates an intelligent 3D representation of a building’s physical and functional systems. Unlike isolated 2D CAD lines, every duct, pipe, valve, and fixture carries geometry, elevation, and engineering metadata.',
  },
  {
    icon: GitBranch,
    title: '2. BIM Modelling Workflow',
    body: 'Our workflow begins with CAD/PDF input review, shared coordinate setup, and project template configuration in Autodesk Revit. Models are authored discipline-by-discipline using clean worksets, standardized family libraries, and progressive model audits.',
  },
  {
    icon: Wind,
    title: '3. HVAC BIM Process',
    body: 'For HVAC systems, we translate mechanical schedules and single-line schematics into accurate supply, return, exhaust, and chilled-water networks. Equipment clearance zones, damper access, insulation thickness, and bottom-of-duct elevations are embedded directly into the model.',
  },
  {
    icon: Cpu,
    title: '4. MEP Coordination',
    body: 'MEP coordination integrates Mechanical, Electrical, Plumbing, and Fire Protection models against Architectural ceilings and Structural framing—ensuring multi-service corridors fit cleanly without crowding maintenance zones.',
  },
  {
    icon: AlertTriangle,
    title: '5. Clash Detection',
    body: 'Federated models are audited in Navisworks Manage using hard-clash and clearance rules. Every collision (such as a duct intersecting a beam or conduit crossing a sloped sanitary pipe) is logged with viewpoints and resolved before field installation.',
  },
  {
    icon: FileCode2,
    title: '6. Revit Modelling & Families',
    body: 'Clean parametric Revit modelling depends on disciplined families (.rfa). We author lightweight equipment, valve, and terminal families with accurate MEP connectors so systems calculate flow, pressure, and schedules reliably.',
  },
  {
    icon: CheckSquare,
    title: '7. BIM Documentation',
    body: 'Sheets, enlarged plant room plans, corridor sections, and shop drawings are extracted directly from the coordinated Revit database—keeping tags, elevations, and Excel quantity schedules synchronized.',
  },
  {
    icon: ShieldCheck,
    title: '8. Quality Control Process',
    body: 'Before any model or drawing set leaves our engineering desk, it passes an internal QA/QC review verifying level alignment, pipe slope continuity, naming rules, zero unaddressed critical clashes, and sheet legibility.',
  },
];

export const TechnologyPage: React.FC = () => {
  const { siteData } = useSiteData();
  const software = siteData?.software ?? [];

  return (
    <>
      <SeoHead
        title="BIM Technology & Engineering Workflows — MH BIM Technology"
        description="Explore BIM concepts, HVAC BIM process, MEP coordination, Navisworks clash detection, LOD 100–500 standards, Revit modelling, and digital construction benefits."
      />

      {/* Hero */}
      <section className="bg-engineering-grid border-b border-white/[0.08] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-heading text-xs font-semibold tracking-[0.22em] text-[#C9A34A]">
            BIM TECHNOLOGY &amp; WORKFLOWS
          </p>
          <h1 className="mt-3 max-w-3xl font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl [text-wrap:balance]">
            How Digital Engineering Eliminates Field Conflicts.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A6A6A6]">
            A practical look at the BIM modelling standards, MEP coordination workflows, clash
            detection, and quality-control practices behind every deliverable at MH BIM Technology.
          </p>
        </div>
      </section>

      {/* Visual Technical Showcase */}
      <section className="border-b border-white/[0.08] bg-[#131519] py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="overflow-hidden rounded-xl border border-white/10 bg-[#181A1F]">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <ResilientImage
                  src="/src/assets/images/bim_mep_coordination_1797062209193.jpg"
                  alt="3D isometric BIM MEP coordination showing ductwork, piping, and structural frame"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-5">
                <h2 className="font-heading text-base font-bold text-white">
                  Federated Multi-Discipline MEP Modelling
                </h2>
                <p className="mt-1.5 text-sm text-[#A6A6A6]">
                  Integrating ductwork, chilled-water piping, electrical raceways, and structural
                  steel within a unified 3D coordinate space.
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-white/10 bg-[#181A1F]">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <ResilientImage
                  src="/src/assets/images/plumbing_mep_model_1797067371486.jpg"
                  alt="3D Revit BIM plumbing and fire protection riser cutaway model"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-5">
                <h2 className="font-heading text-base font-bold text-white">
                  Constructible System Routing &amp; Documentation
                </h2>
                <p className="mt-1.5 text-sm text-[#A6A6A6]">
                  Slope-verified gravity drainage, pressurized risers, and clear sheet extraction
                  aligned for site installation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8 Technical Pillars */}
      <section className="border-b border-white/[0.08] bg-[#101114] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-white sm:text-3xl">
            Core BIM Concepts &amp; Engineering Processes
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {TECH_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-xl border border-white/[0.08] bg-[#16181D] p-6"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#C9A34A]/35 bg-[#C9A34A]/10 text-[#C9A34A]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <h3 className="font-heading text-base font-bold text-white">{pillar.title}</h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#A6A6A6]">{pillar.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* LOD Concepts Matrix */}
      <section className="border-b border-white/[0.08] bg-[#131519] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-heading text-xs font-semibold tracking-[0.2em] text-[#C9A34A]">
              LEVEL OF DEVELOPMENT (LOD)
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold text-white sm:text-3xl">
              LOD 100 to LOD 500 Explained.
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {LOD_LEVELS.map((item) => (
              <div
                key={item.lod}
                className="rounded-xl border border-white/[0.08] bg-[#181A1F] p-5"
              >
                <p className="font-heading text-xs font-bold tracking-wider text-[#C9A34A]">
                  {item.lod}
                </p>
                <h3 className="mt-1.5 font-heading text-base font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A6A6A6]">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Digital Construction Benefits & Software */}
      <section className="bg-[#101114] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="rounded-xl border border-white/[0.09] bg-[#16181D] p-7 lg:col-span-6">
              <h2 className="font-heading text-2xl font-bold text-white">
                Digital Construction Benefits
              </h2>
              <ul className="mt-5 space-y-3 text-sm text-[#A6A6A6]">
                <li className="flex items-start gap-2.5">
                  <span className="font-heading text-xs font-bold text-[#C9A34A] mt-0.5">01.</span>
                  <span>Early spatial clash resolution in virtual coordination rooms rather than costly on-site rework.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-heading text-xs font-bold text-[#C9A34A] mt-0.5">02.</span>
                  <span>Consistent schedules and material take-offs linked directly to the 3D Revit database.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-heading text-xs font-bold text-[#C9A34A] mt-0.5">03.</span>
                  <span>Clear shop drawings and penetration layouts that keep field installation teams aligned.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-heading text-xs font-bold text-[#C9A34A] mt-0.5">04.</span>
                  <span>Seamless remote collaboration across international architectural and MEP stakeholders.</span>
                </li>
              </ul>

              <div className="mt-7">
                <Link
                  to="/quote"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#C9A34A] px-5 py-2.5 font-heading text-xs font-semibold text-[#101114] hover:bg-[#d6b35f]"
                >
                  <span>Discuss Your BIM Requirements</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="rounded-xl border border-white/[0.09] bg-[#16181D] p-7 lg:col-span-6">
              <h2 className="font-heading text-2xl font-bold text-white">
                Software Stack Capabilities
              </h2>
              <div className="mt-5 space-y-3">
                {software.map((sw) => (
                  <div
                    key={sw.id}
                    className="rounded-lg border border-white/[0.07] bg-[#101114] px-4 py-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-heading text-sm font-bold text-white">{sw.name}</span>
                      <span className="text-xs font-medium text-[#C9A34A]">{sw.role}</span>
                    </div>
                    <p className="mt-1 text-xs text-[#A6A6A6]">{sw.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
