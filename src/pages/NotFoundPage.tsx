import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';

export const NotFoundPage: React.FC = () => {
  return (
    <>
      <SeoHead
        title="Page Not Found (404) — MH BIM Technology"
        description="The requested page could not be found on MH BIM Technology."
      />

      <section className="bg-engineering-grid flex min-h-[70vh] items-center py-20">
        <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl border border-[#C9A34A]/35 bg-[#C9A34A]/10 text-[#C9A34A]">
            <Compass className="h-7 w-7" aria-hidden="true" />
          </div>
          <p className="mt-6 font-heading text-xs font-semibold tracking-[0.22em] text-[#C9A34A]">
            ERROR 404
          </p>
          <h1 className="mt-2 font-heading text-3xl font-extrabold text-white sm:text-5xl">
            Coordinate Out of Bounds
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#A6A6A6]">
            The engineering page or model reference you requested could not be found. Return to the
            main portal or submit a direct BIM project enquiry.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to="/"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-[#C9A34A] px-6 py-3 font-heading text-sm font-semibold text-[#101114] transition-colors hover:bg-[#d6b35f]"
            >
              <span>Return to Home</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/services"
              className="inline-flex min-h-[46px] items-center justify-center rounded-md border border-white/20 bg-[#181A1F] px-6 py-3 font-heading text-sm font-semibold text-white transition-colors hover:border-[#C9A34A] hover:text-[#C9A34A]"
            >
              Explore Services
            </Link>
            <Link
              to="/quote"
              className="inline-flex min-h-[46px] items-center justify-center rounded-md border border-white/20 bg-[#181A1F] px-6 py-3 font-heading text-sm font-semibold text-white transition-colors hover:border-[#C9A34A] hover:text-[#C9A34A]"
            >
              Request a Quote
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
