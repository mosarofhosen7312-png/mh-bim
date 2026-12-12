import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Projects', to: '/projects' },
  { label: 'BIM Technology', to: '/technology' },
  { label: 'Careers', to: '/careers' },
  { label: 'Contact', to: '/contact' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#101114]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-6 lg:px-8">
        {/* Brand Logo */}
        <Link to="/" aria-label="MH BIM Technology Home" className="shrink-0">
          <BrandLogo />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden xl:flex items-center gap-6" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `whitespace-nowrap shrink-0 text-[13px] font-medium transition-colors duration-150 ${
                  isActive ? 'text-[#C9A34A]' : 'text-[#A6A6A6] hover:text-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Primary CTA + Mobile/Tablet Hamburger */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/quote"
            className="hidden sm:inline-flex min-h-[40px] items-center justify-center rounded-md bg-[#C9A34A] px-4 py-2 font-heading text-xs font-semibold tracking-wide text-[#101114] whitespace-nowrap transition-colors duration-150 hover:bg-[#d6b35f]"
          >
            Request a Quote
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/10 bg-[#272B32]/50 text-white transition-colors hover:bg-[#272B32] xl:hidden cursor-pointer"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Hamburger Menu */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-white/[0.08] bg-[#14161A] px-4 pb-6 pt-3 xl:hidden"
        >
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `flex min-h-[44px] items-center rounded-md px-3 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#C9A34A]/15 text-[#C9A34A]'
                      : 'text-[#F5F5F2] hover:bg-white/[0.06]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="mt-4 border-t border-white/[0.08] pt-4">
            <Link
              to="/quote"
              className="flex min-h-[46px] w-full items-center justify-center rounded-md bg-[#C9A34A] px-4 py-2.5 font-heading text-sm font-semibold text-[#101114] transition-colors hover:bg-[#d6b35f]"
            >
              Request a Quote
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
