import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { RoutePath, STUDIO_CONTACT } from '../data/salonData';

interface FooterProps {
  onNavigate: (route: RoutePath) => void;
}

const EXPLORE_LINKS: { label: string; route: RoutePath }[] = [
  { label: 'Home', route: '/' },
  { label: 'About Us', route: '/about' },
  { label: 'All Services', route: '/services' },
  { label: 'Gallery', route: '/gallery' },
  { label: 'Our Team', route: '/team' },
  { label: 'Beauty Journal', route: '/journal' },
  { label: 'FAQs', route: '/faq' },
  { label: 'Contact', route: '/contact' },
];

const SERVICE_LINKS: { label: string; route: RoutePath }[] = [
  { label: 'Hair', route: '/services/hair' },
  { label: 'Nails', route: '/services/nails' },
  { label: 'Facials', route: '/services/facials' },
  { label: 'Beauty Essentials', route: '/services/beauty-essentials' },
  { label: 'Spa & Wellness', route: '/services/spa-wellness' },
  { label: 'Bridal Makeup', route: '/services/bridal' },
];

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleLink = (e: React.MouseEvent, route: RoutePath) => {
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <footer className="bg-[#011627] text-[#F6F7F8] border-t border-white/10">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-14 border-b border-white/10">
          {/* Column 1: Brand Area */}
          <div className="lg:col-span-4 space-y-5">
            <a
              href="#/"
              onClick={(e) => handleLink(e, '/')}
              className="inline-block font-display text-2xl font-extrabold tracking-tight text-[#F6F7F8]"
            >
              {STUDIO_CONTACT.brandName}
            </a>
            <p className="font-editorial italic text-base text-[#00FFA6]">
              {STUDIO_CONTACT.tagline}
            </p>
            <p className="text-sm text-[#F6F7F8]/75 leading-relaxed max-w-sm">
              A contemporary Indian beauty lab, salon, and wellness sanctuary in
              Bandra West, Mumbai—crafted for personal expression, modern luxury,
              and thoughtful care.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('/book')}
                className="px-6 py-3 bg-[#FF0055] hover:bg-[#df004b] text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                Book an Appointment
              </button>
            </div>
          </div>

          {/* Column 2: Explore */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#00FFA6]">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.route}>
                  <a
                    href={`#${link.route}`}
                    onClick={(e) => handleLink(e, link.route)}
                    className="text-[#F6F7F8]/80 hover:text-[#F6F7F8] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Our Services */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#00FFA6]">
              Our Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICE_LINKS.map((link) => (
                <li key={link.route}>
                  <a
                    href={`#${link.route}`}
                    onClick={(e) => handleLink(e, link.route)}
                    className="text-[#F6F7F8]/80 hover:text-[#F6F7F8] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Hours */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#00FFA6]">
              Visit the Studio
            </h3>
            <div className="space-y-2.5 text-sm text-[#F6F7F8]/80">
              <p>
                {STUDIO_CONTACT.addressLine1}
                <br />
                {STUDIO_CONTACT.addressLine2}
              </p>
              <p>
                <a
                  href={STUDIO_CONTACT.phoneHref}
                  className="hover:text-[#00FFA6] transition-colors tabular-figures"
                >
                  {STUDIO_CONTACT.phoneDisplay}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${STUDIO_CONTACT.email}`}
                  className="hover:text-[#00FFA6] transition-colors"
                >
                  {STUDIO_CONTACT.email}
                </a>
              </p>
            </div>

            <div className="pt-2 space-y-1 text-xs text-[#F6F7F8]/65">
              {STUDIO_CONTACT.hours.map((item) => (
                <p key={item.days}>
                  <span className="text-[#F6F7F8]/90 font-medium">{item.days}:</span>{' '}
                  {item.time}
                </p>
              ))}
            </div>

            <div className="pt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs font-medium">
              {(
                [
                  ['Instagram', STUDIO_CONTACT.social.instagram],
                  ['Facebook', STUDIO_CONTACT.social.facebook],
                  ['Pinterest', STUDIO_CONTACT.social.pinterest],
                  ['YouTube', STUDIO_CONTACT.social.youtube],
                ] as const
              ).map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-0.5 text-[#F6F7F8]/75 hover:text-[#00FFA6] transition-colors"
                >
                  {label}
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#F6F7F8]/60">
          <p>
            © {new Date().getFullYear()} {STUDIO_CONTACT.brandName} Beauty Studio &amp;
            Spa, Mumbai. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="#/privacy"
              onClick={(e) => handleLink(e, '/privacy')}
              className="hover:text-[#F6F7F8] transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#/terms"
              onClick={(e) => handleLink(e, '/terms')}
              className="hover:text-[#F6F7F8] transition-colors"
            >
              Terms &amp; Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
