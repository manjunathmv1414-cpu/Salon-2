import React, { useState, useEffect, useCallback } from 'react';
import { Phone, Calendar } from 'lucide-react';
import { RoutePath, STUDIO_CONTACT, JOURNAL_ARTICLES } from './data/salonData';
import { Navbar } from './components/Navbar';
import { HomeSections } from './components/HomeSections';
import { HomeExperienceSections } from './components/HomeExperienceSections';
import { InnerPages } from './components/InnerPages';
import { Footer } from './components/Footer';
import { BridalEnquiryModal } from './components/BridalEnquiryModal';

const ROUTE_SEO: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'KALA & CO. — Contemporary Indian Salon, Beauty Lab & Spa',
    description:
      'Make beauty your statement at KALA & CO. Mumbai. Explore bespoke hair styling, nail artistry, facials, beauty essentials, spa rituals, and Indian bridal makeup.',
  },
  '/about': {
    title: 'About KALA & CO. — Luxury Indian Beauty Studio in Mumbai',
    description:
      'Discover the philosophy, architecture, and hospitality behind KALA & CO. Beauty Studio & Spa in Pali Hill, Bandra West, Mumbai.',
  },
  '/services': {
    title: 'All Salon & Spa Services (INR) — KALA & CO. Mumbai',
    description:
      'Browse transparent Indian Rupee starting prices for hair styling, nail artistry, facial treatments, beauty essentials, spa rituals, and bridal consultations.',
  },
  '/services/hair': {
    title: 'Hair Transformation Studio — Cuts, Balayage & Hair Spa | KALA & CO.',
    description:
      'Explore haircuts, balayage highlights, colour, smoothening, and restorative hair spa experiences crafted for Indian hair textures in Mumbai.',
  },
  '/services/nails': {
    title: 'Nail Art Playground — Manicure, Gel Nails & Extensions | KALA & CO.',
    description:
      'Discover precision manicures, pedicures, builder gel nails, chrome glazes, and bespoke nail art at KALA & CO. Mumbai.',
  },
  '/services/facials': {
    title: 'The Skincare Edit — Hydrating & Glow Facials | KALA & CO.',
    description:
      'Experience tailored hydrating, deep cleansing, glow, and special occasion facials in quiet private suites at KALA & CO. Mumbai.',
  },
  '/services/beauty-essentials': {
    title: 'Beauty Essentials — Makeup, Brows, Lashes & Grooming | KALA & CO.',
    description:
      'Complete your look with professional occasion makeup, architectural brow shaping, lash services, threading, and gentle grooming.',
  },
  '/services/spa-wellness': {
    title: 'Spa & Wellness Sanctuary — Massage & Aromatherapy | KALA & CO.',
    description:
      'Step away from city routines with relaxing body massages, aromatherapy rituals, body polishing, and wellness escapes in Bandra West.',
  },
  '/services/bridal': {
    title: 'Indian Bridal Makeup & Hairstyling Atelier — KALA & CO. Mumbai',
    description:
      'Plan your timeless contemporary Indian bridal makeup, pre-wedding looks, and floral hairstyling with a bespoke bridal consultation.',
  },
  '/gallery': {
    title: 'Visual Lookbook — Hair, Nails, Skincare & Bridal | KALA & CO.',
    description:
      'Explore editorial hair transformations, nail artistry, skincare radiance, spa interiors, and Indian bridal styling from KALA & CO.',
  },
  '/team': {
    title: 'Our Studio Specialists — KALA & CO. Mumbai',
    description:
      'Meet the specialist disciplines behind hair design, nail artistry, skincare, spa wellness, and bridal makeup at KALA & CO.',
  },
  '/journal': {
    title: 'Beauty Notes — Editorial Beauty Journal | KALA & CO.',
    description:
      'Read studio advice on Indian hair colour, minimalist nail palettes, calm pre-event skincare, and Indian bridal beauty planning.',
  },
  '/book': {
    title: 'Book an Appointment — KALA & CO. Salon & Spa Mumbai',
    description:
      'Request an appointment across hair, nails, facials, beauty essentials, spa rituals, or bridal makeup at KALA & CO. Bandra West.',
  },
  '/contact': {
    title: 'Contact & Visit Us — KALA & CO. Pali Hill, Mumbai',
    description:
      'Reach KALA & CO. in Bandra West, Mumbai by phone, WhatsApp, or email. View studio hours and directions.',
  },
  '/faq': {
    title: 'Frequently Asked Questions — KALA & CO. Salon & Spa',
    description:
      'Find answers on booking appointments, Indian Rupee pricing, hygiene standards, bridal consultations, and parking at KALA & CO.',
  },
  '/privacy': {
    title: 'Privacy Policy — KALA & CO.',
    description: 'Read how KALA & CO. protects your booking and enquiry details.',
  },
  '/terms': {
    title: 'Terms & Conditions — KALA & CO.',
    description:
      'Review booking, pricing, and rescheduling guidelines for KALA & CO. Beauty Studio & Spa.',
  },
};

function parseHashRoute(): RoutePath {
  const raw = window.location.hash.replace(/^#/, '') || '/';
  if (raw.startsWith('/journal/')) {
    return raw as RoutePath;
  }
  if (raw in ROUTE_SEO) {
    return raw as RoutePath;
  }
  return '/';
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<RoutePath>(() =>
    parseHashRoute()
  );
  const [bridalModalOpen, setBridalModalOpen] = useState(false);

  const navigate = useCallback((nextRoute: RoutePath) => {
    window.location.hash = nextRoute;
    setCurrentRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      setCurrentRoute(parseHashRoute());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Keep SEO title & meta description synced per page
  useEffect(() => {
    let meta = ROUTE_SEO[currentRoute];
    if (!meta && currentRoute.startsWith('/journal/')) {
      const slug = currentRoute.replace('/journal/', '');
      const article = JOURNAL_ARTICLES.find((a) => a.slug === slug);
      meta = article
        ? {
            title: `${article.title} — KALA & CO. Beauty Notes`,
            description: article.excerpt,
          }
        : ROUTE_SEO['/journal'];
    }
    const resolved = meta ?? ROUTE_SEO['/'];
    document.title = resolved.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', resolved.description);
    }
  }, [currentRoute]);

  const handleBookService = useCallback(
    (serviceName: string) => {
      if (serviceName === 'Bridal Makeup') {
        setBridalModalOpen(true);
        return;
      }
      navigate('/book');
    },
    [navigate]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F7F8] text-[#011627]">
      <Navbar currentRoute={currentRoute} onNavigate={navigate} />

      <main className="flex-1">
        {currentRoute === '/' ? (
          <>
            <HomeSections
              onNavigate={navigate}
              onOpenBridalModal={() => setBridalModalOpen(true)}
              onBookService={handleBookService}
            />
            <HomeExperienceSections
              onNavigate={navigate}
              onOpenBridalModal={() => setBridalModalOpen(true)}
              onBookService={handleBookService}
            />
          </>
        ) : (
          <InnerPages
            route={currentRoute}
            onNavigate={navigate}
            onOpenBridalModal={() => setBridalModalOpen(true)}
            onBookService={handleBookService}
          />
        )}
      </main>

      <Footer onNavigate={navigate} />

      {/* Slim Mobile Conversion Bar (strictly compact, well within 15% mobile sticky cap) */}
      <div className="md:hidden sticky bottom-0 z-40 bg-[#011627]/95 backdrop-blur-md border-t border-white/15 px-4 py-2.5 flex items-center justify-between gap-3">
        <a
          href={STUDIO_CONTACT.phoneHref}
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#F6F7F8] py-2 px-3 border border-white/20 whitespace-nowrap"
        >
          <Phone className="w-3.5 h-3.5 text-[#00FFA6]" />
          Call Studio
        </a>
        <button
          type="button"
          onClick={() => navigate('/book')}
          className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 bg-[#FF0055] text-white text-xs font-bold whitespace-nowrap"
        >
          <Calendar className="w-3.5 h-3.5" />
          Request Appointment
        </button>
      </div>

      <BridalEnquiryModal
        isOpen={bridalModalOpen}
        onClose={() => setBridalModalOpen(false)}
      />
    </div>
  );
}
