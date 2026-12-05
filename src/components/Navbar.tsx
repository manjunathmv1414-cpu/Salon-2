import React, { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { RoutePath, STUDIO_CONTACT } from '../data/salonData';

interface NavbarProps {
  currentRoute: RoutePath;
  onNavigate: (route: RoutePath) => void;
}

const PRIMARY_NAV: { label: string; route: RoutePath }[] = [
  { label: 'Services', route: '/services' },
  { label: 'Bridal', route: '/services/bridal' },
  { label: 'Lookbook', route: '/gallery' },
  { label: 'Journal', route: '/journal' },
  { label: 'Studio', route: '/about' },
];

const MOBILE_ALL_LINKS: { label: string; route: RoutePath }[] = [
  { label: 'Home', route: '/' },
  { label: 'All Services', route: '/services' },
  { label: 'Hair Studio', route: '/services/hair' },
  { label: 'Nail Atelier', route: '/services/nails' },
  { label: 'Facial Treatments', route: '/services/facials' },
  { label: 'Beauty Essentials', route: '/services/beauty-essentials' },
  { label: 'Spa & Wellness', route: '/services/spa-wellness' },
  { label: 'Bridal Makeup', route: '/services/bridal' },
  { label: 'Lookbook Gallery', route: '/gallery' },
  { label: 'Beauty Journal', route: '/journal' },
  { label: 'About Us', route: '/about' },
  { label: 'Our Team', route: '/team' },
  { label: 'FAQs', route: '/faq' },
  { label: 'Contact Us', route: '/contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ currentRoute, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent, route: RoutePath) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#011627]/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 h-16 md:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-[#F6F7F8] hover:text-[#00FFA6] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#00FFA6] focus-visible:outline-offset-4"
        >
          {STUDIO_CONTACT.brandName}
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 lg:gap-9"
        >
          {PRIMARY_NAV.map((item) => {
            const isActive =
              currentRoute === item.route ||
              (item.route === '/services' &&
                currentRoute.startsWith('/services/') &&
                currentRoute !== '/services/bridal') ||
              (item.route === '/journal' && currentRoute.startsWith('/journal/'));

            return (
              <a
                key={item.route}
                href={`#${item.route}`}
                onClick={(e) => handleLinkClick(e, item.route)}
                className={`relative text-sm font-medium tracking-wide transition-colors whitespace-nowrap shrink-0 py-1 focus-visible:outline-2 focus-visible:outline-[#00FFA6] focus-visible:outline-offset-4 ${
                  isActive
                    ? 'text-[#00FFA6]'
                    : 'text-[#F6F7F8]/85 hover:text-[#F6F7F8]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#00FFA6]"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action (+ mobile menu trigger on small screens) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onNavigate('/book');
            }}
            className="px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#FF0055] hover:bg-[#e0004b] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#00FFA6] focus-visible:outline-offset-2"
          >
            Book Appointment
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden p-2.5 text-[#F6F7F8] hover:text-[#00FFA6] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#011627] border-t border-white/10 max-h-[82vh] overflow-y-auto">
          <div className="px-6 py-6 grid grid-cols-2 gap-x-6 gap-y-3">
            {MOBILE_ALL_LINKS.map((item) => {
              const active = currentRoute === item.route;
              return (
                <a
                  key={item.route}
                  href={`#${item.route}`}
                  onClick={(e) => handleLinkClick(e, item.route)}
                  className={`py-2.5 text-sm font-medium border-b border-white/10 flex items-center justify-between ${
                    active ? 'text-[#00FFA6]' : 'text-[#F6F7F8]/90'
                  }`}
                >
                  <span className="truncate">{item.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-50 shrink-0" />
                </a>
              );
            })}
          </div>
          <div className="px-6 pb-6 pt-2 flex flex-col gap-3 border-t border-white/10">
            <a
              href={STUDIO_CONTACT.phoneHref}
              className="text-sm text-[#F6F7F8]/80 hover:text-[#00FFA6]"
            >
              Concierge: {STUDIO_CONTACT.phoneDisplay}
            </a>
            <p className="text-xs text-[#F6F7F8]/60">
              {STUDIO_CONTACT.addressLine1}, {STUDIO_CONTACT.addressLine2}
            </p>
          </div>
        </div>
      )}
    </header>
  );
};
