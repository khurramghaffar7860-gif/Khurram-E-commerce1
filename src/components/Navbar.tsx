import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Our Services' },
  { to: '/projects', label: 'Our Projects' },
  { to: '/goals', label: 'Our Goals' },
  { to: '/training', label: 'E-Commerce Training' },
  { to: '/contact', label: 'Contact Us' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-24 sm:h-28 lg:h-32 flex items-center justify-between gap-4 lg:gap-6">
        <Link
          to="/"
          aria-label="Khurram Business Consulting Home"
          className="inline-flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
        >
          <picture>
            <source
              type="image/webp"
              srcSet="/assets/optimized/logo-160.webp 160w, /assets/optimized/logo-320.webp 320w"
              sizes="(min-width: 1024px) 112px, (min-width: 640px) 96px, 80px"
            />
            <img
              src="/assets/aistudio/brown_minimalist_excavator_logo_design_950e2496.png"
              alt="Khurram Business Consulting"
              width={112}
              height={112}
              decoding="sync"
              fetchPriority="high"
              referrerPolicy="no-referrer"
              className="h-20 sm:h-24 lg:h-28 w-auto object-contain"
            />
          </picture>
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-5 text-sm font-medium text-slate-600"
        >
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `py-1 whitespace-nowrap shrink-0 border-b-2 transition-colors duration-150 ${
                  isActive
                    ? 'text-navy-950 border-blue-700 font-semibold'
                    : 'border-transparent hover:text-navy-950 hover:border-slate-300'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3 shrink-0">
          <Link
            to="/register"
            className="px-3.5 py-2 text-xs font-semibold text-navy-900 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
          >
            Register for Training
          </Link>
          <Link
            to="/contact"
            className="px-4 py-2 text-xs font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0"
          >
            Get Free Consultation
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 text-navy-950 hover:bg-slate-50 transition-colors"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="xl:hidden bg-white border-b border-slate-200 px-4 sm:px-6 py-4">
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-blue-50 text-blue-800 font-semibold'
                      : 'text-slate-700 hover:bg-slate-50 hover:text-navy-950'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
          <div className="mt-4 pt-4 border-t border-slate-200 flex flex-col sm:flex-row gap-3">
            <Link
              to="/contact"
              className="flex-1 text-center px-4 py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors"
            >
              Get Free Consultation
            </Link>
            <Link
              to="/register"
              className="flex-1 text-center px-4 py-2.5 text-sm font-semibold text-navy-950 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
            >
              Register for Training
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
