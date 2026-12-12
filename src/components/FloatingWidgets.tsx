import React, { useState, useEffect } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSiteData } from '../context/SiteContext';

export const FloatingWidgets: React.FC = () => {
  const { siteData } = useSiteData();
  const [cookieDismissed, setCookieDismissed] = useState(false);
  const [waOpen, setWaOpen] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem('mh_bim_cookie_ack') === '1') {
        setCookieDismissed(true);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const acknowledgeCookie = () => {
    setCookieDismissed(true);
    try {
      localStorage.setItem('mh_bim_cookie_ack', '1');
    } catch {
      // Ignore storage errors
    }
  };

  const whatsappRaw = siteData?.company.whatsapp || '';
  const digits = whatsappRaw.replace(/\D/g, '');
  const hasRealWhatsApp = digits.length >= 8 && !whatsappRaw.includes('PLACEHOLDER');

  return (
    <>
      {/* WhatsApp Floating Action Button */}
      <div className="fixed bottom-4 right-4 z-30 flex flex-col items-end gap-2">
        {waOpen && !hasRealWhatsApp && (
          <div className="w-72 rounded-xl border border-[#C9A34A]/35 bg-[#181A1F] p-4 shadow-2xl">
            <div className="flex items-start justify-between gap-2">
              <p className="font-heading text-xs font-bold text-[#C9A34A]">
                WhatsApp Engineering Desk
              </p>
              <button
                type="button"
                onClick={() => setWaOpen(false)}
                className="text-[#A6A6A6] hover:text-white cursor-pointer"
                aria-label="Close WhatsApp info"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[#A6A6A6]">
              WhatsApp number is currently a placeholder ({whatsappRaw || '[WHATSAPP PLACEHOLDER]'}).
              Set your official WhatsApp number in the Admin Console or submit your project via
              our Quote page.
            </p>
            <Link
              to="/quote"
              onClick={() => setWaOpen(false)}
              className="mt-3 inline-flex min-h-[36px] w-full items-center justify-center rounded-md bg-[#C9A34A] px-3 py-1.5 font-heading text-xs font-semibold text-[#101114]"
            >
              Go to Request a Quote
            </Link>
          </div>
        )}

        {hasRealWhatsApp ? (
          <a
            href={`https://wa.me/${digits}?text=${encodeURIComponent(
              'Hello MH BIM Technology, I would like to discuss a BIM / MEP project.'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-emerald-500/40 bg-[#181A1F] px-4 py-2.5 font-heading text-xs font-semibold text-white shadow-2xl transition-colors hover:border-emerald-400 hover:bg-[#20242A]"
            aria-label="Chat on WhatsApp"
          >
            <MessageCircle className="h-4 w-4 text-emerald-400" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        ) : (
          <button
            type="button"
            onClick={() => setWaOpen((prev) => !prev)}
            className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-[#C9A34A]/40 bg-[#181A1F] px-4 py-2.5 font-heading text-xs font-semibold text-white shadow-2xl transition-colors hover:border-[#C9A34A] cursor-pointer"
            aria-label="WhatsApp contact options"
          >
            <MessageCircle className="h-4 w-4 text-[#C9A34A]" aria-hidden="true" />
            <span>WhatsApp</span>
          </button>
        )}
      </div>

      {/* Subtle Bottom-Left Privacy Notice */}
      {!cookieDismissed && (
        <div
          role="region"
          aria-label="Privacy notice"
          className="fixed bottom-4 left-4 z-30 max-w-sm rounded-xl border border-white/15 bg-[#181A1F]/95 p-4 shadow-2xl backdrop-blur-md"
        >
          <p className="text-xs leading-relaxed text-[#A6A6A6]">
            We use essential browser storage solely for interface preferences and protect all
            submitted BIM files privately on our server.
          </p>
          <div className="mt-3 flex items-center gap-3">
            <button
              type="button"
              onClick={acknowledgeCookie}
              className="min-h-[34px] rounded-md bg-[#C9A34A] px-3 py-1 font-heading text-xs font-semibold text-[#101114] hover:bg-[#d6b35f] cursor-pointer"
            >
              Accept
            </button>
            <Link to="/contact" className="text-xs text-[#F5F5F2] hover:text-[#C9A34A]">
              Contact Info
            </Link>
          </div>
        </div>
      )}
    </>
  );
};
