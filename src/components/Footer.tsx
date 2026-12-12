import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, Lock } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { useSiteData } from '../context/SiteContext';

type LegalModalType = 'privacy' | 'terms' | null;

export const Footer: React.FC = () => {
  const { siteData } = useSiteData();
  const [legalModal, setLegalModal] = useState<LegalModalType>(null);

  const company = siteData?.company;
  const services = siteData?.services ?? [];

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLegalModal(null);
    };
    if (legalModal) window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [legalModal]);

  const isPlaceholder = (val?: string) => !val || val.includes('PLACEHOLDER');

  return (
    <footer className="border-t border-white/[0.08] bg-[#0B0C0E] text-[#A6A6A6]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand & Intro */}
          <div className="lg:col-span-4">
            <Link to="/" aria-label="MH BIM Technology Home">
              <BrandLogo />
            </Link>
            <p className="mt-4 text-xs font-semibold tracking-[0.2em] text-[#C9A34A]">
              {company?.tagline || 'NEXT-LEVEL DIGITAL ENGINEERING'}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#A6A6A6]">
              Remote-first BIM engineering and MEP digital modelling services supporting
              consultants, mechanical &amp; HVAC contractors, architects, and construction firms
              across India and international markets.
            </p>
            <p className="mt-4 font-heading text-xs font-semibold tracking-[0.18em] text-[#F5F5F2]">
              {company?.brandStatement || 'DESIGN • MODEL • INNOVATE • AUTOMATION'}
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-xs font-semibold tracking-[0.16em] text-white uppercase">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link to="/" className="hover:text-[#C9A34A] transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-[#C9A34A] transition-colors">About Us</Link></li>
              <li><Link to="/services" className="hover:text-[#C9A34A] transition-colors">Services</Link></li>
              <li><Link to="/projects" className="hover:text-[#C9A34A] transition-colors">Projects</Link></li>
              <li><Link to="/technology" className="hover:text-[#C9A34A] transition-colors">BIM Technology</Link></li>
              <li><Link to="/careers" className="hover:text-[#C9A34A] transition-colors">Careers</Link></li>
              <li><Link to="/contact" className="hover:text-[#C9A34A] transition-colors">Contact Us</Link></li>
              <li><Link to="/quote" className="hover:text-[#C9A34A] transition-colors">Request a Quote</Link></li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-xs font-semibold tracking-[0.16em] text-white uppercase">
              BIM Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {services.slice(0, 12).map((srv) => (
                <li key={srv.id}>
                  <Link
                    to={`/services#${srv.slug}`}
                    className="hover:text-[#C9A34A] transition-colors"
                  >
                    {srv.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Social */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-xs font-semibold tracking-[0.16em] text-white uppercase">
              Contact Information
            </h3>
            <div className="mt-4 space-y-2.5 text-sm">
              <p className="text-[#F5F5F2]">{company?.location || 'Remote-first, India'}</p>
              <p>
                Email:{' '}
                {isPlaceholder(company?.email) ? (
                  <span className="text-[#A6A6A6]">{company?.email || '[BUSINESS EMAIL PLACEHOLDER]'}</span>
                ) : (
                  <a href={`mailto:${company?.email}`} className="text-[#F5F5F2] hover:text-[#C9A34A]">
                    {company?.email}
                  </a>
                )}
              </p>
              <p>
                Phone:{' '}
                {isPlaceholder(company?.phone) ? (
                  <span className="text-[#A6A6A6]">{company?.phone || '[PHONE PLACEHOLDER]'}</span>
                ) : (
                  <a href={`tel:${company?.phone}`} className="text-[#F5F5F2] hover:text-[#C9A34A]">
                    {company?.phone}
                  </a>
                )}
              </p>
              <p>
                WhatsApp:{' '}
                <span className="text-[#A6A6A6]">
                  {company?.whatsapp || '[WHATSAPP PLACEHOLDER]'}
                </span>
              </p>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-4 text-xs">
              {company?.socialLinks?.linkedin ? (
                <a
                  href={company.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#F5F5F2] hover:text-[#C9A34A]"
                >
                  LinkedIn
                </a>
              ) : (
                <span className="text-[#6E727A]">LinkedIn (Configure in Admin)</span>
              )}
              {company?.socialLinks?.youtube && (
                <a
                  href={company.socialLinks.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#F5F5F2] hover:text-[#C9A34A]"
                >
                  YouTube
                </a>
              )}
              {company?.socialLinks?.instagram && (
                <a
                  href={company.socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#F5F5F2] hover:text-[#C9A34A]"
                >
                  Instagram
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Legal Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-[#7B7F87]">
            &copy; {new Date().getFullYear()} MH BIM Technology. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-5 text-xs">
            <button
              type="button"
              onClick={() => setLegalModal('privacy')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setLegalModal('terms')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Terms &amp; Conditions
            </button>
            <a href="/sitemap.xml" className="hover:text-white transition-colors">
              Sitemap
            </a>
            <Link
              to="/admin"
              className="inline-flex items-center gap-1 text-[#C9A34A] hover:underline"
            >
              <Lock className="h-3 w-3" aria-hidden="true" />
              <span>Owner Admin</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Privacy & Terms Modal */}
      {legalModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-xl border border-white/15 bg-[#181A1F] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
              <h3 className="font-heading text-lg font-bold text-white">
                {legalModal === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="flex h-9 w-9 items-center justify-center rounded-md border border-white/10 bg-[#272B32] text-white hover:bg-white/10 cursor-pointer"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#A6A6A6]">
              {legalModal === 'privacy' ? (
                <>
                  <p>
                    MH BIM Technology collects contact details, project specifications, uploaded
                    engineering files, and career applications strictly to evaluate client enquiries,
                    prepare BIM project quotations, and review talent applications.
                  </p>
                  <p>
                    Uploaded drawings (PDF, DWG, RVT, IFC, DOCX, ZIP) and resumes are stored in a
                    private, non-public server directory accessible only to authenticated site
                    administrators.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    All engineering deliverables—including Revit models, Navisworks coordination files,
                    and HVAC shop drawings—are governed by the mutually executed project scope, LOD
                    requirements, and BIM Execution Plan.
                  </p>
                  <p>
                    Sample project entries labelled as demonstration projects illustrate BIM workflows
                    and capabilities and do not represent unverified client claims.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
