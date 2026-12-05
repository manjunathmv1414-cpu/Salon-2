import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Clock,
  CheckCircle2,
  X,
} from 'lucide-react';
import {
  SERVICE_PILLARS,
  NAIL_STYLE_LOOKS,
  LOOKBOOK_ITEMS,
  TEAM_SPECIALTIES,
  JOURNAL_ARTICLES,
  FAQ_ITEMS,
  STUDIO_CONTACT,
  STUDIO_HOTSPOTS,
  RoutePath,
} from '../data/salonData';
import { EditorialMedia } from './EditorialMedia';
import { BookingSection } from './BookingSection';

interface InnerPageProps {
  route: RoutePath;
  onNavigate: (route: RoutePath) => void;
  onOpenBridalModal: () => void;
  onBookService: (serviceName: string) => void;
}

const RelatedServicesBar: React.FC<{
  excludeId: string;
  onNavigate: (route: RoutePath) => void;
}> = ({ excludeId, onNavigate }) => {
  const others = SERVICE_PILLARS.filter((p) => p.id !== excludeId).slice(0, 3);
  return (
    <section className="bg-[#F6F7F8] border-t border-[#011627]/10 py-16">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#011627]/55 mb-6">
          Explore Related Studio Disciplines
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {others.map((pillar) => (
            <button
              key={pillar.id}
              type="button"
              onClick={() => onNavigate(pillar.route)}
              className="group text-left bg-white border border-[#011627]/10 p-6 hover:border-[#FF0055] transition-colors flex flex-col justify-between gap-4"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FF0055]">
                  {pillar.index} · {pillar.shortTitle}
                </p>
                <h3 className="text-xl font-bold text-[#011627] mt-1">
                  {pillar.name}
                </h3>
                <p className="text-xs text-[#011627]/65 mt-2 line-clamp-2">
                  {pillar.summary}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#011627] group-hover:text-[#FF0055]">
                Explore {pillar.name} <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export const InnerPages: React.FC<InnerPageProps> = ({
  route,
  onNavigate,
  onOpenBridalModal,
  onBookService,
}) => {
  const [selectedNailIdx, setSelectedNailIdx] = useState(0);
  const [essentialsTab, setEssentialsTab] = useState<'all' | 'glam' | 'grooming'>('all');
  const [spaMood, setSpaMood] = useState<'unwind' | 'glow' | 'restore'>('unwind');
  const [galleryFilter, setGalleryFilter] = useState<string>('All');
  const [activeLightbox, setActiveLightbox] = useState<number | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [contactSent, setContactSent] = useState(false);
  const [contactForm, setContactForm] = useState({ name: '', phone: '', message: '' });

  // =========================================================================
  // 1. ALL SERVICES PAGE
  // =========================================================================
  if (route === '/services') {
    return (
      <div className="bg-[#F6F7F8]">
        <section className="bg-[#011627] text-[#F6F7F8] py-20">
          <div className="max-w-[1400px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#00FFA6] mb-3">
                Complete Service Menu · Priced in INR (₹)
              </p>
              <h1 className="font-display text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.04]">
                Six Disciplines. One Modern Beauty Studio.
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-sm sm:text-base text-[#F6F7F8]/75 leading-relaxed">
                Explore indicative starting rates in Indian Rupees across hair,
                nails, skincare, beauty essentials, and wellness—plus bespoke
                Indian bridal consultations.
              </p>
            </div>
          </div>
        </section>

        <section className="max-w-[1400px] mx-auto px-5 sm:px-8 py-16 space-y-12">
          {SERVICE_PILLARS.map((pillar, idx) => (
            <div
              key={pillar.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-white border border-[#011627]/10 overflow-hidden items-stretch"
            >
              <div
                className={`lg:col-span-4 min-h-[280px] ${
                  idx % 2 === 1 ? 'lg:order-2' : ''
                }`}
              >
                <EditorialMedia
                  variant={pillar.mediaVariant}
                  alt={pillar.name}
                  className="w-full h-full min-h-[280px]"
                  showFrameAccent
                />
              </div>

              <div className="lg:col-span-8 p-7 sm:p-10 flex flex-col justify-between gap-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FF0055]">
                      {pillar.index} · {pillar.eyebrow}
                    </span>
                    <span className="text-xs font-bold text-[#011627]/65 tabular-figures">
                      {pillar.priceIndicator}
                    </span>
                  </div>
                  <h2 className="text-3xl font-extrabold text-[#011627]">
                    {pillar.name}
                  </h2>
                  <p className="text-sm text-[#011627]/75 mt-2 max-w-2xl">
                    {pillar.summary}
                  </p>

                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 border-t border-[#011627]/10 pt-5">
                    {pillar.services.map((srv) => (
                      <div
                        key={srv.name}
                        className="flex items-baseline justify-between gap-3 text-sm"
                      >
                        <span className="font-medium text-[#011627]">{srv.name}</span>
                        <span className="text-xs font-semibold text-[#011627]/65 tabular-figures whitespace-nowrap">
                          {srv.startingPriceInr}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-4 border-t border-[#011627]/10">
                  <button
                    type="button"
                    onClick={() => onNavigate(pillar.route)}
                    className="px-6 py-3 bg-[#011627] hover:bg-[#FF0055] text-white text-xs font-semibold transition-colors inline-flex items-center gap-2"
                  >
                    View {pillar.name} Page <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      pillar.id === 'bridal'
                        ? onOpenBridalModal()
                        : onBookService(pillar.name)
                    }
                    className="px-6 py-3 border border-[#011627]/25 hover:border-[#011627] text-xs font-semibold text-[#011627]"
                  >
                    {pillar.id === 'bridal'
                      ? 'Plan Bridal Consultation'
                      : `Book ${pillar.name}`}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </section>
      </div>
    );
  }

  // =========================================================================
  // 2. HAIR SERVICES PAGE (Midnight Navy Architectural Editorial)
  // =========================================================================
  if (route === '/services/hair') {
    const hair = SERVICE_PILLARS[0];
    return (
      <div>
        <section className="bg-[#011627] text-[#F6F7F8] py-16 md:py-24">
          <div className="max-w-[1400px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#00FFA6]">
                The Hair Transformation Studio
              </p>
              <h1 className="font-display text-4xl sm:text-6xl font-extrabold leading-[1.04]">
                A New Look. <span className="text-[#FF0055]">A New Energy.</span>
              </h1>
              <p className="text-base text-[#F6F7F8]/80 leading-relaxed max-w-xl">
                {hair.summary} Every appointment opens with a personalised scalp,
                density, and undertone assessment tailored to Indian hair textures.
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onBookService('Hair')}
                  className="px-7 py-4 bg-[#FF0055] hover:bg-[#df004b] text-white text-sm font-semibold transition-colors"
                >
                  Book Hair Appointment
                </button>
              </div>
            </div>
            <div className="lg:col-span-6 grid grid-cols-12 gap-4 items-end">
              <EditorialMedia
                variant="hair-main"
                alt="Indian woman balayage waves at KALA & CO. Hair Studio"
                className="col-span-7 aspect-[3/4]"
              />
              <EditorialMedia
                variant="hair-closeup"
                alt="Close-up Indian hair gloss and wave shine"
                className="col-span-5 aspect-[4/5]"
              />
            </div>
          </div>
        </section>

        <section className="bg-white py-20">
          <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
            <div className="max-w-xl mb-12">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FF0055]">
                Studio Menu · Indicative INR Rates
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#011627] mt-2">
                Hair Services &amp; Rituals
              </h2>
            </div>

            <div className="divide-y divide-[#011627]/15 border-t border-b border-[#011627]/15">
              {hair.services.map((srv, idx) => (
                <div
                  key={srv.name}
                  className="py-7 grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
                >
                  <div className="md:col-span-4 flex items-baseline gap-4">
                    <span className="text-xs font-bold text-[#FF0055] tabular-figures">
                      0{idx + 1}
                    </span>
                    <h3 className="text-xl font-bold text-[#011627]">{srv.name}</h3>
                  </div>
                  <p className="md:col-span-5 text-sm text-[#011627]/75 leading-relaxed">
                    {srv.description}
                  </p>
                  <div className="md:col-span-3 flex md:flex-col items-baseline md:items-end justify-between gap-1">
                    <span className="text-base font-extrabold text-[#011627] tabular-figures">
                      From {srv.startingPriceInr}
                    </span>
                    <span className="text-xs text-[#011627]/55">{srv.duration}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <BookingSection initialService="Hair" compactTop />
        <RelatedServicesBar excludeId="hair" onNavigate={onNavigate} />
      </div>
    );
  }

  // =========================================================================
  // 3. NAIL SERVICES PAGE (Cloud White + Tangerine & Pink Studio Playground)
  // =========================================================================
  if (route === '/services/nails') {
    const nails = SERVICE_PILLARS[1];
    const activeLook = NAIL_STYLE_LOOKS[selectedNailIdx];
    return (
      <div className="bg-[#F6F7F8]">
        <section className="py-16 md:py-24">
          <div className="max-w-[1400px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF7700]">
                The Nail Art Playground
              </p>
              <h1 className="font-display text-4xl sm:text-6xl font-extrabold text-[#011627] leading-[1.04]">
                Your Style, Down to the Last Detail.
              </h1>
              <p className="text-base text-[#011627]/75 leading-relaxed">
                {nails.summary} Performed at our sunlit travertine nail counter
                with sterilised single-client implements.
              </p>
              <button
                type="button"
                onClick={() => onBookService('Nails')}
                className="px-7 py-4 bg-[#FF7700] hover:bg-[#e56b00] text-[#011627] text-sm font-bold transition-colors"
              >
                Reserve Nail Bar Seat
              </button>
            </div>
            <div className="lg:col-span-7">
              <EditorialMedia
                variant="nails-main"
                alt="Luxury manicure and coral tangerine nail designs at KALA & CO."
                className="aspect-[16/10] w-full"
                showFrameAccent
              />
            </div>
          </div>
        </section>

        {/* Interactive Nail Lookbook & Menu Split */}
        <section className="bg-white py-20 border-y border-[#011627]/10">
          <div className="max-w-[1400px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5 bg-[#011627] text-[#F6F7F8] p-8 space-y-6 h-fit">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#00FFA6]">
                Signature Finish Studio
              </p>
              <div className="flex flex-wrap gap-2">
                {NAIL_STYLE_LOOKS.map((look, i) => (
                  <button
                    key={look.id}
                    type="button"
                    onClick={() => setSelectedNailIdx(i)}
                    className={`px-3 py-2 text-xs font-semibold transition-colors ${
                      i === selectedNailIdx
                        ? 'bg-[#FF0055] text-white'
                        : 'bg-white/10 text-[#F6F7F8]/80 hover:bg-white/20'
                    }`}
                  >
                    {look.name}
                  </button>
                ))}
              </div>
              <div className="flex items-end gap-3 pt-4">
                {activeLook.swatches.map((hex, idx) => (
                  <div
                    key={hex + idx}
                    className="flex-1 rounded-t-full border border-white/20"
                    style={{
                      height: idx === 1 ? '100px' : '76px',
                      backgroundColor: hex,
                    }}
                  />
                ))}
              </div>
              <div className="space-y-2 pt-2">
                <h2 className="text-2xl font-bold">{activeLook.name}</h2>
                <p className="text-xs text-[#FF7700] uppercase tracking-widest font-semibold">
                  {activeLook.finish} · From {activeLook.startingPriceInr}
                </p>
                <p className="text-sm text-[#F6F7F8]/80 leading-relaxed">
                  {activeLook.note}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <h2 className="text-3xl font-extrabold text-[#011627]">
                Nail Services Menu
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {nails.services.map((srv) => (
                  <div
                    key={srv.name}
                    className="p-6 bg-[#F6F7F8] border border-[#011627]/10 space-y-2"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="text-lg font-bold text-[#011627]">
                        {srv.name}
                      </h3>
                      <span className="text-sm font-extrabold text-[#FF0055] tabular-figures">
                        {srv.startingPriceInr}
                      </span>
                    </div>
                    <p className="text-sm text-[#011627]/75 leading-relaxed">
                      {srv.description}
                    </p>
                    <p className="text-xs text-[#011627]/55 pt-1">{srv.duration}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <BookingSection initialService="Nails" compactTop />
        <RelatedServicesBar excludeId="nails" onNavigate={onNavigate} />
      </div>
    );
  }

  // =========================================================================
  // 4. FACIAL TREATMENTS PAGE (Luminous Skincare Edit)
  // =========================================================================
  if (route === '/services/facials') {
    const facials = SERVICE_PILLARS[2];
    return (
      <div className="bg-white">
        <section className="max-w-[1400px] mx-auto px-5 sm:px-8 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <EditorialMedia
              variant="facials-main"
              alt="Serene Indian facial and skincare ritual portrait"
              className="aspect-[3/4] w-full"
            />
          </div>
          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#011627]/60">
              The Skincare Edit · Private Acoustic Suites
            </p>
            <h1 className="font-display text-4xl sm:text-6xl font-extrabold text-[#011627] leading-[1.05]">
              Your Skin Deserves a Moment.
            </h1>
            <p className="text-base sm:text-lg text-[#011627]/75 leading-relaxed max-w-2xl">
              {facials.summary} Our facial experiences focus on gentle cleansing,
              hydration, tactile massage, and skin comfort—tailored thoughtfully
              around your existing skincare routine.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4 border-t border-[#011627]/10">
              {facials.services.map((srv) => (
                <div key={srv.name} className="space-y-1.5 py-2">
                  <div className="flex items-baseline justify-between gap-2">
                    <h2 className="text-base font-bold text-[#011627]">{srv.name}</h2>
                    <span className="text-sm font-bold text-[#011627] tabular-figures">
                      {srv.startingPriceInr}
                    </span>
                  </div>
                  <p className="text-xs text-[#011627]/70 leading-relaxed">
                    {srv.description}
                  </p>
                  <p className="text-[11px] text-[#011627]/50">{srv.duration}</p>
                </div>
              ))}
            </div>
            <div className="pt-4">
              <button
                type="button"
                onClick={() => onBookService('Facials')}
                className="px-7 py-4 bg-[#011627] hover:bg-[#FF0055] text-white text-sm font-semibold transition-colors"
              >
                Book Facial Experience
              </button>
            </div>
          </div>
        </section>

        <BookingSection initialService="Facials" compactTop />
        <RelatedServicesBar excludeId="facials" onNavigate={onNavigate} />
      </div>
    );
  }

  // =========================================================================
  // 5. BEAUTY ESSENTIALS PAGE (Cosmetic Campaign Split + Filterable Explorer)
  // =========================================================================
  if (route === '/services/beauty-essentials') {
    const essentials = SERVICE_PILLARS[3];
    const filtered =
      essentialsTab === 'all'
        ? essentials.services
        : essentialsTab === 'glam'
        ? essentials.services.filter((s) =>
            ['Professional Makeup', 'Eyelash Services', 'Beauty Grooming'].includes(
              s.name
            )
          )
        : essentials.services.filter((s) =>
            ['Eyebrow Shaping', 'Threading', 'Waxing'].includes(s.name)
          );

    return (
      <div className="bg-[#F6F7F8]">
        <section className="bg-[#FF0055] text-white py-16 md:py-24">
          <div className="max-w-[1400px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/85">
                The Everyday Beauty Collection
              </p>
              <h1 className="font-display text-4xl sm:text-6xl font-extrabold leading-[1.04]">
                Every Detail Makes the Difference.
              </h1>
              <p className="text-base text-white/90 leading-relaxed max-w-xl">
                {essentials.summary} Clean brow architecture, gentle grooming,
                and polished occasion makeup built for effortless wear.
              </p>
            </div>
            <div className="lg:col-span-5">
              <EditorialMedia
                variant="essentials-main"
                alt="Beauty essentials and everyday grooming collection"
                className="aspect-[4/3] w-full border border-white/25"
              />
            </div>
          </div>
        </section>

        <section className="max-w-[1400px] mx-auto px-5 sm:px-8 py-16">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <h2 className="text-3xl font-extrabold text-[#011627]">
              Essentials Menu
            </h2>
            <div className="flex items-center gap-2">
              {(
                [
                  ['all', 'All Essentials'],
                  ['glam', 'Makeup & Lashes'],
                  ['grooming', 'Brows & Grooming'],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setEssentialsTab(key)}
                  className={`px-4 py-2 text-xs font-semibold transition-colors ${
                    essentialsTab === key
                      ? 'bg-[#011627] text-[#00FFA6]'
                      : 'bg-white border border-[#011627]/15 text-[#011627]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filtered.map((srv) => (
              <div
                key={srv.name}
                className="bg-white border border-[#011627]/10 p-7 flex flex-col justify-between gap-5"
              >
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-[#FF7700] tabular-figures">
                    {srv.duration}
                  </p>
                  <h3 className="text-xl font-bold text-[#011627]">{srv.name}</h3>
                  <p className="text-sm text-[#011627]/75 leading-relaxed">
                    {srv.description}
                  </p>
                </div>
                <div className="pt-4 border-t border-[#011627]/10 flex items-center justify-between">
                  <span className="text-base font-extrabold text-[#011627] tabular-figures">
                    From {srv.startingPriceInr}
                  </span>
                  <button
                    type="button"
                    onClick={() => onBookService('Beauty Essentials')}
                    className="text-xs font-bold text-[#FF0055] hover:text-[#011627]"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <BookingSection initialService="Beauty Essentials" compactTop />
        <RelatedServicesBar excludeId="beauty-essentials" onNavigate={onNavigate} />
      </div>
    );
  }

  // =========================================================================
  // 6. SPA & WELLNESS PAGE (Midnight Sanctuary Retreat + Mood Planner)
  // =========================================================================
  if (route === '/services/spa-wellness') {
    const spa = SERVICE_PILLARS[4];
    const moodMap = {
      unwind: {
        title: 'Deep Evening Unwind',
        note: 'Slow-tempo aromatherapy and warm botanical oil massage to quiet a long city week.',
        recommended: ['Relaxing Body Massage', 'Aromatherapy Experiences'],
      },
      glow: {
        title: 'Pre-Celebration Satin Glow',
        note: 'Full-body botanical exfoliation and rich butter polishing for supple, radiant skin.',
        recommended: ['Body Polishing', 'Body Scrubs'],
      },
      restore: {
        title: 'Complete Sanctuary Escape',
        note: 'Unhurried two-hour sensory immersion combining body polish, warm oil work, and scalp care.',
        recommended: ['Spa Rituals', 'Wellness Treatments'],
      },
    };

    return (
      <div className="bg-[#011627] text-[#F6F7F8]">
        <section className="relative py-20 md:py-28">
          <div className="max-w-[1400px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#00FFA6]">
                The Reset Experience · Private Spa Suites
              </p>
              <h1 className="font-editorial text-4xl sm:text-6xl font-semibold leading-[1.08]">
                Slow Down. Switch Off.{' '}
                <span className="italic text-[#00FFA6]">Feel Good.</span>
              </h1>
              <p className="text-base text-[#F6F7F8]/80 leading-relaxed max-w-xl">
                {spa.summary}
              </p>

              {/* Interactive Mood Selector */}
              <div className="pt-4 space-y-4">
                <p className="text-xs uppercase tracking-[0.16em] text-[#F6F7F8]/60">
                  Choose your preferred pace
                </p>
                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      ['unwind', 'Unwind'],
                      ['glow', 'Body Polish & Glow'],
                      ['restore', 'Full Reset Ritual'],
                    ] as const
                  ).map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setSpaMood(key)}
                      className={`px-4 py-2 text-xs font-semibold transition-colors ${
                        spaMood === key
                          ? 'bg-[#00FFA6] text-[#011627]'
                          : 'border border-white/25 text-[#F6F7F8]'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                <div className="p-5 bg-[#062138] border border-[#00FFA6]/25 space-y-2">
                  <p className="text-sm font-bold text-[#00FFA6]">
                    {moodMap[spaMood].title}
                  </p>
                  <p className="text-sm text-[#F6F7F8]/80">
                    {moodMap[spaMood].note}
                  </p>
                  <p className="text-xs text-[#F6F7F8]/60">
                    Recommended: {moodMap[spaMood].recommended.join(' · ')}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <EditorialMedia
                variant="spa-main"
                alt="Midnight spa sanctuary interior at KALA & CO."
                className="aspect-[16/10] w-full border border-white/15"
              />
            </div>
          </div>
        </section>

        <section className="bg-[#062138] py-20 border-t border-white/10">
          <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
            <h2 className="text-3xl font-extrabold mb-10">
              Spa &amp; Wellness Rituals
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {spa.services.map((srv) => (
                <div
                  key={srv.name}
                  className="p-7 bg-[#011627] border border-white/10 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="text-xl font-bold">{srv.name}</h3>
                      <span className="text-base font-bold text-[#00FFA6] tabular-figures">
                        From {srv.startingPriceInr}
                      </span>
                    </div>
                    <p className="text-sm text-[#F6F7F8]/75 mt-2 leading-relaxed">
                      {srv.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between text-xs text-[#F6F7F8]/55 pt-3 border-t border-white/10">
                    <span>Duration: {srv.duration}</span>
                    <button
                      type="button"
                      onClick={() => onBookService('Spa & Wellness')}
                      className="text-[#00FFA6] font-semibold hover:underline"
                    >
                      Enquire Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <BookingSection initialService="Spa & Wellness" compactTop />
        <RelatedServicesBar excludeId="spa-wellness" onNavigate={onNavigate} />
      </div>
    );
  }

  // =========================================================================
  // 7. BRIDAL MAKEUP PAGE (Indian Bridal Vogue Editorial)
  // =========================================================================
  if (route === '/services/bridal') {
    const bridal = SERVICE_PILLARS[5];
    return (
      <div className="bg-[#011627] text-[#F6F7F8]">
        <section className="py-16 md:py-24">
          <div className="max-w-[1400px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#FF7700]">
                The Indian Bridal Editorial
              </p>
              <h1 className="font-editorial text-4xl sm:text-6xl font-semibold leading-[1.06]">
                The Bride. The Beauty.{' '}
                <span className="italic text-[#FF0055]">The Moment.</span>
              </h1>
              <p className="text-base sm:text-lg text-[#F6F7F8]/80 leading-relaxed max-w-xl">
                {bridal.summary} Every bridal booking is designed individually
                around your wedding events, attire, jewellery, lighting, and
                personal beauty aesthetic.
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <button
                  type="button"
                  onClick={onOpenBridalModal}
                  className="px-8 py-4 bg-[#FF0055] hover:bg-[#df004b] text-white text-sm font-semibold transition-colors"
                >
                  Plan Your Bridal Look
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <EditorialMedia
                variant="bridal-main"
                alt="Indian bridal editorial beauty portrait"
                className="aspect-[3/4] w-full max-w-lg mx-auto"
              />
            </div>
          </div>
        </section>

        <section className="bg-[#F6F7F8] text-[#011627] py-20">
          <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
            <div className="max-w-2xl mb-12">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FF0055]">
                Bespoke Wedding Services
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold mt-2">
                Curated Across Every Wedding Ceremony
              </h2>
              <p className="text-sm text-[#011627]/75 mt-3 leading-relaxed">
                Because each Indian wedding itinerary varies by ceremonies,
                location, and family styling requirements, proposals are shared
                individually after your private bridal consultation.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {bridal.services.map((srv, idx) => (
                <div
                  key={srv.name}
                  className="bg-white border border-[#011627]/10 p-7 space-y-3"
                >
                  <span className="text-xs font-bold text-[#FF7700] tabular-figures">
                    0{idx + 1}
                  </span>
                  <h3 className="text-xl font-bold text-[#011627]">{srv.name}</h3>
                  <p className="text-sm text-[#011627]/75 leading-relaxed">
                    {srv.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-12 bg-[#011627] text-[#F6F7F8] p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2 max-w-xl">
                <h3 className="font-editorial text-2xl sm:text-3xl font-semibold">
                  Begin Your Bridal Consultation
                </h3>
                <p className="text-sm text-[#F6F7F8]/80">
                  Share your wedding dates, ceremony list, and preferred looks to
                  schedule a dedicated consultation with our bridal team.
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenBridalModal}
                className="px-7 py-4 bg-[#FF0055] hover:bg-[#df004b] text-white text-sm font-semibold whitespace-nowrap shrink-0"
              >
                Open Bridal Enquiry Form
              </button>
            </div>
          </div>
        </section>

        <RelatedServicesBar excludeId="bridal" onNavigate={onNavigate} />
      </div>
    );
  }

  // =========================================================================
  // 8. GALLERY LOOKBOOK PAGE
  // =========================================================================
  if (route === '/gallery') {
    const categories = [
      'All',
      'Hair Transformations',
      'Nail Artistry',
      'Skincare',
      'Beauty Essentials',
      'Spa Experiences',
      'Bridal Makeup',
    ];
    const items =
      galleryFilter === 'All'
        ? LOOKBOOK_ITEMS
        : LOOKBOOK_ITEMS.filter((i) => i.category === galleryFilter);

    return (
      <div className="bg-[#F6F7F8] min-h-screen">
        <section className="bg-[#011627] text-[#F6F7F8] py-16 md:py-20">
          <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#00FFA6] mb-3">
              Beauty in Motion
            </p>
            <h1 className="font-display text-4xl sm:text-6xl font-extrabold">
              The Studio Lookbook.
            </h1>
          </div>
        </section>

        <section className="max-w-[1400px] mx-auto px-5 sm:px-8 py-14">
          <div className="flex flex-wrap gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setGalleryFilter(cat);
                  setActiveLightbox(null);
                }}
                className={`px-4 py-2 text-xs font-semibold transition-colors ${
                  galleryFilter === cat
                    ? 'bg-[#011627] text-[#00FFA6]'
                    : 'bg-white border border-[#011627]/15 text-[#011627]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveLightbox(idx)}
                className="group text-left bg-white border border-[#011627]/10 overflow-hidden"
              >
                <EditorialMedia
                  variant={item.mediaVariant}
                  alt={item.title}
                  className="aspect-[4/5] w-full"
                  imgClassName="group-hover:scale-105"
                />
                <div className="p-5 space-y-1">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#FF0055] font-semibold">
                    {item.category}
                  </p>
                  <h2 className="text-lg font-bold text-[#011627]">{item.title}</h2>
                  <p className="text-xs text-[#011627]/70">{item.caption}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {activeLightbox !== null && items[activeLightbox] && (
          <div
            className="fixed inset-0 z-50 bg-[#011627]/95 flex items-center justify-center p-6"
            role="dialog"
            aria-modal="true"
          >
            <button
              type="button"
              onClick={() => setActiveLightbox(null)}
              aria-label="Close image preview"
              className="absolute top-6 right-6 p-2 text-white hover:text-[#00FFA6]"
            >
              <X className="w-6 h-6" />
            </button>
            <div className="max-w-3xl w-full bg-[#062138] border border-white/15 overflow-hidden">
              <EditorialMedia
                variant={items[activeLightbox].mediaVariant}
                alt={items[activeLightbox].title}
                className="aspect-[4/3] w-full"
              />
              <div className="p-6 text-white flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-[#00FFA6] uppercase tracking-widest">
                    {items[activeLightbox].category}
                  </p>
                  <p className="text-xl font-bold mt-1">
                    {items[activeLightbox].title}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setActiveLightbox(null);
                    onNavigate('/book');
                  }}
                  className="px-5 py-2.5 bg-[#FF0055] text-xs font-semibold whitespace-nowrap"
                >
                  Book Similar Look
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // 9. ABOUT US PAGE
  // =========================================================================
  if (route === '/about') {
    return (
      <div className="bg-[#F6F7F8]">
        <section className="bg-[#011627] text-[#F6F7F8] py-20">
          <div className="max-w-[1400px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#00FFA6]">
                About KALA &amp; CO. · Bandra West, Mumbai
              </p>
              <h1 className="font-display text-4xl sm:text-6xl font-extrabold leading-[1.04]">
                Beauty Is Your Signature.
              </h1>
              <p className="text-base sm:text-lg text-[#F6F7F8]/80 leading-relaxed max-w-2xl">
                Conceived as a contemporary Indian beauty lab and wellness
                sanctuary, KALA &amp; CO. merges international editorial craft
                with warm Indian hospitality. Every mirror, acoustic suite, and
                consultation is designed around individuality.
              </p>
            </div>
            <div className="lg:col-span-5">
              <EditorialMedia
                variant="studio-main"
                alt="KALA & CO. studio interiors in Pali Hill, Mumbai"
                className="aspect-[4/3] w-full"
              />
            </div>
          </div>
        </section>

        <section className="max-w-[1400px] mx-auto px-5 sm:px-8 py-20">
          <h2 className="text-3xl font-extrabold text-[#011627] mb-10">
            Inside Our Six Studio Spaces
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {STUDIO_HOTSPOTS.map((space) => (
              <div
                key={space.id}
                className="bg-white border border-[#011627]/10 p-7 space-y-3"
              >
                <span className="text-xs font-bold text-[#FF0055] tabular-figures">
                  Zone {space.shortCode}
                </span>
                <h3 className="text-xl font-bold text-[#011627]">{space.title}</h3>
                <p className="text-sm text-[#011627]/75 leading-relaxed">
                  {space.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <BookingSection compactTop />
      </div>
    );
  }

  // =========================================================================
  // 10. OUR TEAM PAGE
  // =========================================================================
  if (route === '/team') {
    return (
      <div className="bg-[#F6F7F8]">
        <section className="bg-[#011627] text-[#F6F7F8] py-20">
          <div className="max-w-[1400px] mx-auto px-5 sm:px-8 max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#00FFA6] mb-3">
              The People Behind the Beauty
            </p>
            <h1 className="font-display text-4xl sm:text-6xl font-extrabold leading-[1.04]">
              Beauty Is Personal. So Is Our Approach.
            </h1>
            <p className="text-base text-[#F6F7F8]/80 mt-5 leading-relaxed">
              Rather than rushing clients through fixed templates, our
              specialist teams collaborate across disciplines so your hair,
              skin, nails, and makeup feel naturally cohesive.
            </p>
          </div>
        </section>

        <section className="max-w-[1400px] mx-auto px-5 sm:px-8 py-20 space-y-8">
          {TEAM_SPECIALTIES.map((team, idx) => (
            <div
              key={team.id}
              className="bg-white border border-[#011627]/10 p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-5 space-y-2">
                <span className="text-xs font-bold text-[#FF0055] tabular-figures">
                  Discipline 0{idx + 1}
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#011627]">
                  {team.roleTitle}
                </h2>
                <p className="text-xs font-semibold text-[#011627]/60">
                  {team.discipline}
                </p>
              </div>
              <div className="lg:col-span-7 space-y-4">
                <p className="text-base text-[#011627]/80 leading-relaxed">
                  {team.studioApproach}
                </p>
                <p className="text-xs font-semibold text-[#011627]">
                  Core focus · {team.focusAreas.join(' · ')}
                </p>
              </div>
            </div>
          ))}
        </section>
      </div>
    );
  }

  // =========================================================================
  // 11. BEAUTY JOURNAL & INDIVIDUAL BLOG ARTICLES
  // =========================================================================
  if (route === '/journal') {
    return (
      <div className="bg-[#F6F7F8]">
        <section className="bg-[#011627] text-[#F6F7F8] py-20">
          <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#FF7700] mb-3">
              Beauty Notes · The Editorial Journal
            </p>
            <h1 className="font-display text-4xl sm:text-6xl font-extrabold">
              Beauty Has a Lot to Say.
            </h1>
          </div>
        </section>

        <section className="max-w-[1400px] mx-auto px-5 sm:px-8 py-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          {JOURNAL_ARTICLES.map((article) => (
            <article
              key={article.slug}
              className="bg-white border border-[#011627]/10 overflow-hidden flex flex-col"
            >
              <EditorialMedia
                variant={article.mediaVariant}
                alt={article.title}
                className="aspect-[16/10] w-full"
              />
              <div className="p-8 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs text-[#011627]/60">
                    <span className="font-semibold text-[#FF0055]">
                      {article.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h2 className="text-2xl font-extrabold text-[#011627] leading-snug">
                    {article.title}
                  </h2>
                  <p className="text-sm text-[#011627]/75 leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate(`/journal/${article.slug}`)}
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#011627] hover:text-[#FF0055] w-fit"
                >
                  Read Full Article <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </section>
      </div>
    );
  }

  if (route.startsWith('/journal/')) {
    const slug = route.replace('/journal/', '');
    const article =
      JOURNAL_ARTICLES.find((a) => a.slug === slug) ?? JOURNAL_ARTICLES[0];
    const related = JOURNAL_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 2);

    return (
      <article className="bg-white">
        <div className="bg-[#011627] text-[#F6F7F8] py-16">
          <div className="max-w-4xl mx-auto px-5 sm:px-8 space-y-5">
            <button
              type="button"
              onClick={() => onNavigate('/journal')}
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#00FFA6] hover:underline"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Beauty Journal
            </button>
            <div className="flex items-center gap-2 text-xs text-[#F6F7F8]/70">
              <span>{article.category}</span>
              <span aria-hidden="true">·</span>
              <span>{article.publishedLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{article.readTime}</span>
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold leading-tight">
              {article.title}
            </h1>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-5 sm:px-8 py-12 space-y-10">
          <EditorialMedia
            variant={article.mediaVariant}
            alt={article.title}
            className="aspect-[16/9] w-full"
          />

          <div className="space-y-6 text-base sm:text-lg text-[#011627]/85 leading-relaxed">
            {article.bodyParagraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          <div className="bg-[#F6F7F8] border border-[#011627]/10 p-7 space-y-3">
            <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-[#FF0055]">
              Studio Takeaways
            </h2>
            <ul className="space-y-2 text-sm text-[#011627]/85">
              {article.keyTakeaways.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span className="text-[#FF0055] font-bold">·</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-8 border-t border-[#011627]/15">
            <h2 className="text-xl font-bold text-[#011627] mb-6">
              Continue Reading
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {related.map((rel) => (
                <button
                  key={rel.slug}
                  type="button"
                  onClick={() => onNavigate(`/journal/${rel.slug}`)}
                  className="text-left p-5 bg-[#F6F7F8] hover:bg-[#011627] hover:text-white transition-colors space-y-2"
                >
                  <p className="text-xs font-semibold text-[#FF0055]">
                    {rel.category}
                  </p>
                  <p className="font-bold text-base leading-snug">{rel.title}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </article>
    );
  }

  // =========================================================================
  // 12. APPOINTMENT BOOKING PAGE
  // =========================================================================
  if (route === '/book') {
    return (
      <div className="bg-[#F6F7F8]">
        <section className="bg-[#011627] text-[#F6F7F8] py-14">
          <div className="max-w-[1400px] mx-auto px-5 sm:px-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#00FFA6] mb-2">
                Appointments &amp; Enquiries
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-extrabold">
                Book Your Beauty Experience.
              </h1>
            </div>
            <button
              type="button"
              onClick={onOpenBridalModal}
              className="px-6 py-3 border border-[#FF7700] text-[#FF7700] hover:bg-[#FF7700] hover:text-[#011627] text-xs font-bold transition-colors whitespace-nowrap w-fit"
            >
              Looking for Bridal Makeup? Open Bridal Form
            </button>
          </div>
        </section>
        <BookingSection compactTop />
      </div>
    );
  }

  // =========================================================================
  // 13. CONTACT US PAGE
  // =========================================================================
  if (route === '/contact') {
    return (
      <div className="bg-[#F6F7F8]">
        <section className="bg-[#011627] text-[#F6F7F8] py-16 md:py-20">
          <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#00FFA6] mb-3">
              Visit or Reach Our Concierge
            </p>
            <h1 className="font-display text-4xl sm:text-6xl font-extrabold">
              Contact KALA &amp; CO.
            </h1>
          </div>
        </section>

        <section className="max-w-[1400px] mx-auto px-5 sm:px-8 py-16 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#011627]/10 p-8 space-y-5">
              <h2 className="text-2xl font-bold text-[#011627]">
                Bandra West Flagship Studio
              </h2>
              <div className="space-y-4 text-sm text-[#011627]/80">
                <p className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#FF0055] shrink-0 mt-1" />
                  <span>
                    {STUDIO_CONTACT.addressLine1}
                    <br />
                    {STUDIO_CONTACT.addressLine2}
                  </span>
                </p>
                <p className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#FF0055] shrink-0" />
                  <a
                    href={STUDIO_CONTACT.phoneHref}
                    className="font-semibold hover:text-[#FF0055] tabular-figures"
                  >
                    {STUDIO_CONTACT.phoneDisplay}
                  </a>
                </p>
                <p className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#FF0055] shrink-0" />
                  <a
                    href={`mailto:${STUDIO_CONTACT.email}`}
                    className="font-semibold hover:text-[#FF0055]"
                  >
                    {STUDIO_CONTACT.email}
                  </a>
                </p>
                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#FF7700] shrink-0 mt-1" />
                  <div>
                    {STUDIO_CONTACT.hours.map((h) => (
                      <p key={h.days}>
                        <strong>{h.days}:</strong> {h.time}
                      </p>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-3 flex flex-wrap gap-3">
                <a
                  href={`https://wa.me/${STUDIO_CONTACT.whatsappNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#011627] text-[#00FFA6] text-xs font-bold"
                >
                  <MessageCircle className="w-4 h-4" /> Chat on WhatsApp
                </a>
                <a
                  href={STUDIO_CONTACT.phoneHref}
                  className="inline-flex items-center gap-2 px-5 py-3 border border-[#011627]/25 text-xs font-bold text-[#011627]"
                >
                  <Phone className="w-4 h-4" /> Call Studio
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-[#011627]/10 p-8 sm:p-10">
            {contactSent ? (
              <div className="py-10 space-y-4">
                <CheckCircle2 className="w-8 h-8 text-[#FF0055]" />
                <h2 className="text-2xl font-bold text-[#011627]">
                  Message Received
                </h2>
                <p className="text-sm text-[#011627]/75">
                  Thank you, {contactForm.name}. Our studio concierge will get
                  back to you shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setContactSent(false);
                    setContactForm({ name: '', phone: '', message: '' });
                  }}
                  className="px-6 py-3 bg-[#011627] text-white text-xs font-semibold"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!contactForm.name.trim() || !contactForm.message.trim()) return;
                  setContactSent(true);
                }}
                className="space-y-5"
              >
                <h2 className="text-2xl font-bold text-[#011627]">
                  Send a Direct Note
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={contactForm.name}
                      onChange={(e) =>
                        setContactForm({ ...contactForm, name: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-[#F6F7F8] border border-[#011627]/15 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1.5">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={contactForm.phone}
                      onChange={(e) =>
                        setContactForm({ ...contactForm, phone: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-[#F6F7F8] border border-[#011627]/15 text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1.5">
                    Message *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={contactForm.message}
                    onChange={(e) =>
                      setContactForm({ ...contactForm, message: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-[#F6F7F8] border border-[#011627]/15 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="px-7 py-3.5 bg-[#FF0055] hover:bg-[#df004b] text-white text-sm font-semibold"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </section>
      </div>
    );
  }

  // =========================================================================
  // 14. FREQUENTLY ASKED QUESTIONS PAGE
  // =========================================================================
  if (route === '/faq') {
    return (
      <div className="bg-[#F6F7F8]">
        <section className="bg-[#011627] text-[#F6F7F8] py-16 md:py-20">
          <div className="max-w-4xl mx-auto px-5 sm:px-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#00FFA6] mb-3">
              Guest Information
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold">
              Frequently Asked Questions
            </h1>
          </div>
        </section>

        <section className="max-w-4xl mx-auto px-5 sm:px-8 py-16">
          <div className="divide-y divide-[#011627]/15 border-t border-b border-[#011627]/15 bg-white">
            {FAQ_ITEMS.map((item, idx) => {
              const expanded = openFaq === idx;
              return (
                <div key={item.question} className="p-6">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(expanded ? null : idx)}
                    aria-expanded={expanded}
                    className="w-full text-left flex items-center justify-between gap-4"
                  >
                    <span className="font-display text-base sm:text-lg font-bold text-[#011627]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#FF0055] shrink-0 transition-transform ${
                        expanded ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {expanded && (
                    <p className="mt-4 text-sm text-[#011627]/75 leading-relaxed pr-8">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    );
  }

  // =========================================================================
  // 15. PRIVACY POLICY & TERMS & CONDITIONS
  // =========================================================================
  const isPrivacy = route === '/privacy';
  return (
    <div className="bg-white">
      <section className="bg-[#011627] text-[#F6F7F8] py-16">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#00FFA6] mb-2">
            Legal &amp; Studio Policies
          </p>
          <h1 className="font-display text-4xl font-extrabold">
            {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
          </h1>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-5 sm:px-8 py-14 space-y-6 text-sm sm:text-base text-[#011627]/80 leading-relaxed">
        {isPrivacy ? (
          <>
            <p>
              KALA &amp; CO. Beauty Studio &amp; Spa respects your privacy. Details
              submitted through our appointment enquiry, bridal consultation, or
              contact forms—including your name, phone number, email address,
              and service preferences—are used solely to coordinate your salon
              or spa booking.
            </p>
            <h2 className="text-xl font-bold text-[#011627] pt-2">
              Information Usage &amp; Confidentiality
            </h2>
            <p>
              We do not sell or share personal enquiry information with third
              parties for marketing. If you wish to update or remove your
              contact record, write to {STUDIO_CONTACT.email}.
            </p>
          </>
        ) : (
          <>
            <p>
              Appointments at KALA &amp; CO. Beauty Studio &amp; Spa are confirmed
              by our concierge team following your online, telephone, or
              WhatsApp enquiry.
            </p>
            <h2 className="text-xl font-bold text-[#011627] pt-2">
              Pricing, Consultations &amp; Rescheduling
            </h2>
            <p>
              All studio prices are displayed in Indian Rupees (₹) as indicative
              starting rates. Final pricing is confirmed prior to beginning your
              service based on hair length, custom colour or nail artistry
              detail, and treatment duration. Please notify our concierge at
              least 12 hours ahead for rescheduling.
            </p>
          </>
        )}
      </section>
    </div>
  );
};
