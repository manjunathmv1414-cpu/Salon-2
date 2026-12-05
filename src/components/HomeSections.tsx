import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, ArrowDown, Sparkles } from 'lucide-react';
import {
  SERVICE_PILLARS,
  NAIL_STYLE_LOOKS,
  RoutePath,
  ServicePillar,
} from '../data/salonData';
import { EditorialMedia } from './EditorialMedia';

interface HomeSectionsProps {
  onNavigate: (route: RoutePath) => void;
  onOpenBridalModal: () => void;
  onBookService: (serviceName: string) => void;
}

const CategoryEmblem: React.FC<{ id: ServicePillar['id']; color: string }> = ({
  id,
  color,
}) => {
  switch (id) {
    case 'hair':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M5 19C9 15 8 7 14 5C17 4 19 6 19 9C19 13 14 14 13 19" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M9 19C11 16 12 12 16 10" stroke={color} strokeWidth="1.2" strokeLinecap="round" opacity="0.65" />
        </svg>
      );
    case 'nails':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M8 20V11C8 7.5 10 4 12 4C14 4 16 7.5 16 11V20" stroke={color} strokeWidth="1.5" />
          <path d="M8 13H16" stroke={color} strokeWidth="1.3" />
        </svg>
      );
    case 'facials':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="7.5" stroke={color} strokeWidth="1.4" />
          <path d="M12 4.5C14.5 8 14.5 16 12 19.5" stroke={color} strokeWidth="1.2" />
        </svg>
      );
    case 'beauty-essentials':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M6 18L18 6" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M14 6H18V10" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="8" cy="8" r="2.5" stroke={color} strokeWidth="1.3" />
        </svg>
      );
    case 'spa-wellness':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 15C8 11 16 11 20 15" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
          <path d="M6 19C9.5 16 14.5 16 18 19" stroke={color} strokeWidth="1.2" strokeLinecap="round" opacity="0.65" />
          <circle cx="12" cy="7.5" r="2.5" stroke={color} strokeWidth="1.4" />
        </svg>
      );
    case 'bridal':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 3L14.8 9.2L21 12L14.8 14.8L12 21L9.2 14.8L3 12L9.2 9.2L12 3Z" stroke={color} strokeWidth="1.4" />
        </svg>
      );
  }
};

export const HomeSections: React.FC<HomeSectionsProps> = ({
  onNavigate,
  onOpenBridalModal,
  onBookService,
}) => {
  const [activeDiscoveryIdx, setActiveDiscoveryIdx] = useState(0);
  const [activeNailIdx, setActiveNailIdx] = useState(0);
  const [activeFacialIdx, setActiveFacialIdx] = useState(0);
  const [activeEssentialIdx, setActiveEssentialIdx] = useState(0);
  const [activeSpaIdx, setActiveSpaIdx] = useState(0);

  const activeDiscovery = SERVICE_PILLARS[activeDiscoveryIdx];
  const hairPillar = SERVICE_PILLARS[0];
  const nailsPillar = SERVICE_PILLARS[1];
  const facialsPillar = SERVICE_PILLARS[2];
  const essentialsPillar = SERVICE_PILLARS[3];
  const spaPillar = SERVICE_PILLARS[4];
  const bridalPillar = SERVICE_PILLARS[5];

  const activeNailStyle = NAIL_STYLE_LOOKS[activeNailIdx];
  const activeFacial = facialsPillar.services[activeFacialIdx];
  const activeEssential = essentialsPillar.services[activeEssentialIdx];
  const activeSpa = spaPillar.services[activeSpaIdx];

  return (
    <>
      {/* =====================================================================
          SECTION 01: THE BEAUTY COVER – INTERACTIVE HERO EXPERIENCE
         ===================================================================== */}
      <section className="relative bg-[#011627] text-[#F6F7F8] overflow-hidden">
        {/* Precision Neon Mint architectural SVG line work */}
        <svg
          className="pointer-events-none absolute top-0 left-0 w-full h-full opacity-30"
          viewBox="0 0 1440 820"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <path
            d="M-60 660 C240 580 420 740 760 620 C980 542 1180 610 1500 500"
            stroke="#00FFA6"
            strokeWidth="1"
          />
          <circle cx="118" cy="142" r="78" stroke="#00FFA6" strokeWidth="0.8" strokeDasharray="3 6" />
          <line x1="720" y1="0" x2="720" y2="820" stroke="#F6F7F8" strokeOpacity="0.06" />
        </svg>

        <div className="relative max-w-[1400px] mx-auto px-5 sm:px-8 py-12 lg:py-0">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch gap-10 lg:gap-12 lg:min-h-[84vh]">
            {/* Left: Asymmetric Typographic Cover Composition */}
            <div className="lg:col-span-6 flex flex-col justify-center py-6 lg:py-20 z-10">
              <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.22em] uppercase text-[#00FFA6] mb-6">
                <span className="inline-block w-8 h-[1.5px] bg-[#00FFA6]" aria-hidden="true" />
                <span>The Modern Beauty Destination</span>
              </div>

              <h1 className="font-display font-extrabold tracking-tight leading-[1.02] text-[clamp(2.65rem,5.2vw,4.75rem)] text-[#F6F7F8] max-w-xl">
                Make Beauty{' '}
                <span className="font-editorial italic font-medium text-[#F6F7F8]/95">
                  Your
                </span>{' '}
                <span className="relative inline-block">
                  <span
                    className="absolute -inset-x-2 bottom-1 top-2 bg-[#FF0055] -z-10"
                    aria-hidden="true"
                  />
                  <span className="relative px-1">Statement.</span>
                </span>
              </h1>

              <p className="mt-7 text-base sm:text-lg text-[#F6F7F8]/80 leading-relaxed max-w-lg">
                Discover a world of personalised beauty, creative styling,
                luxurious treatments, and relaxing experiences designed around
                you at our Pali Hill studio in Mumbai.
              </p>

              {/* Primary + Secondary CTAs */}
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('/book')}
                  className="px-7 py-4 bg-[#FF0055] hover:bg-[#df004b] text-white text-sm font-semibold tracking-wide transition-colors whitespace-nowrap"
                >
                  Book an Appointment
                </button>
                <a
                  href="#beauty-discovery"
                  className="inline-flex items-center gap-2 px-7 py-4 border border-[#F6F7F8]/30 hover:border-[#00FFA6] text-[#F6F7F8] hover:text-[#00FFA6] text-sm font-semibold tracking-wide transition-colors whitespace-nowrap"
                >
                  Discover Your Beauty
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>

              {/* Clean unboxed editorial studio index */}
              <div className="mt-12 pt-7 border-t border-white/10 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#F6F7F8]/70">
                <span className="text-[#F6F7F8] font-medium">Hair Studio</span>
                <span aria-hidden="true">·</span>
                <span>Nail Atelier</span>
                <span aria-hidden="true">·</span>
                <span>Skincare Edit</span>
                <span aria-hidden="true">·</span>
                <span>Spa Sanctuary</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#FF7700] font-medium">Indian Bridal Editorial</span>
              </div>

              <a
                href="#beauty-discovery"
                className="mt-8 inline-flex items-center gap-2 text-xs font-medium tracking-[0.16em] uppercase text-[#F6F7F8]/55 hover:text-[#00FFA6] transition-colors w-fit"
              >
                <ArrowDown className="w-3.5 h-3.5" />
                Scroll to explore
              </a>
            </div>

            {/* Right: Oversized Editorial Indian Model Cover */}
            <div className="lg:col-span-6 relative flex items-stretch py-2 lg:py-12">
              <div className="relative w-full min-h-[460px] lg:min-h-[620px]">
                {/* Offset Neon Mint architectural frame */}
                <div
                  className="hidden sm:block absolute -top-3 -right-3 w-48 h-48 border-t border-r border-[#00FFA6]/70 pointer-events-none"
                  aria-hidden="true"
                />
                <div
                  className="hidden sm:block absolute -bottom-3 -left-3 w-36 h-36 border-b border-l border-[#FF0055] pointer-events-none"
                  aria-hidden="true"
                />

                <EditorialMedia
                  variant="hero-cover"
                  alt="Stylish Indian model editorial beauty cover portrait with bold berry lip and sculpted dark waves"
                  className="w-full h-full min-h-[460px] lg:min-h-[620px]"
                />

                {/* Editorial caption overlay with measured dark scrim */}
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#011627]/95 via-[#011627]/55 to-transparent p-6 sm:p-8 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#00FFA6]">
                      Signature Campaign
                    </p>
                    <p className="font-editorial italic text-lg sm:text-xl text-[#F6F7F8] mt-1">
                      Beauty Is Your Signature.
                    </p>
                  </div>
                  <p className="text-xs text-[#F6F7F8]/75 text-right whitespace-nowrap">
                    Bandra West · Mumbai
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 02: THE BEAUTY EXPERIENCE – INTERACTIVE SERVICE DISCOVERY
         ===================================================================== */}
      <section id="beauty-discovery" className="bg-[#F6F7F8] py-20 md:py-28">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#FF0055] mb-3">
                02 · Interactive Beauty Discovery
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#011627] leading-[1.08]">
                What Does Your Beauty Moment Look Like?
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base text-[#011627]/75 leading-relaxed">
                From a fresh new look to a relaxing escape, select a discipline
                below to explore experiences designed to make every visit
                special.
              </p>
            </div>
          </div>

          {/* Asymmetrical Interactive Switcher — NOT 6 identical cards */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Left: Expanding Interactive Category Selector */}
            <div className="lg:col-span-5 flex flex-col justify-between border-t border-[#011627]/15">
              {SERVICE_PILLARS.map((pillar, idx) => {
                const isSelected = idx === activeDiscoveryIdx;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => setActiveDiscoveryIdx(idx)}
                    className={`group w-full text-left py-5 px-4 sm:px-5 border-b border-[#011627]/15 transition-colors flex items-center justify-between gap-4 ${
                      isSelected
                        ? 'bg-[#011627] text-[#F6F7F8]'
                        : 'bg-transparent text-[#011627] hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <span
                        className={`text-xs font-bold tabular-figures tracking-widest ${
                          isSelected ? 'text-[#00FFA6]' : 'text-[#011627]/45'
                        }`}
                      >
                        {pillar.index}
                      </span>
                      <CategoryEmblem
                        id={pillar.id}
                        color={isSelected ? pillar.accentHex : '#011627'}
                      />
                      <div className="min-w-0">
                        <span className="block font-display text-lg sm:text-xl font-bold truncate">
                          {pillar.name}
                        </span>
                        <span
                          className={`block text-xs mt-0.5 truncate ${
                            isSelected ? 'text-[#F6F7F8]/70' : 'text-[#011627]/60'
                          }`}
                        >
                          {pillar.shortTitle} · {pillar.priceIndicator}
                        </span>
                      </div>
                    </div>

                    <ArrowRight
                      className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                        isSelected
                          ? 'text-[#00FFA6] translate-x-1'
                          : 'text-[#011627]/40 group-hover:translate-x-1'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Right: Live Transitioning Editorial Showcase */}
            <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-12 bg-white border border-[#011627]/10 overflow-hidden">
              <div className="md:col-span-7 relative min-h-[340px] md:min-h-[500px]">
                <EditorialMedia
                  key={activeDiscovery.id}
                  variant={activeDiscovery.mediaVariant}
                  alt={`${activeDiscovery.name} experience at KALA & CO.`}
                  className="w-full h-full min-h-[340px] md:min-h-[500px]"
                  showFrameAccent
                />
              </div>

              <div className="md:col-span-5 p-7 sm:p-8 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs font-semibold tracking-[0.16em] uppercase">
                    <span style={{ color: activeDiscovery.accentHex === '#00FFA6' ? '#011627' : activeDiscovery.accentHex }}>
                      {activeDiscovery.eyebrow}
                    </span>
                    <span className="text-[#011627]/45 tabular-figures">
                      {activeDiscovery.index} / 06
                    </span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#011627] leading-tight">
                    {activeDiscovery.headline}
                  </h3>

                  <p className="text-sm text-[#011627]/75 leading-relaxed">
                    {activeDiscovery.summary}
                  </p>

                  <div className="pt-3 border-t border-[#011627]/10 space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#011627]/55">
                      Featured Experiences
                    </p>
                    <ul className="space-y-1.5 text-sm text-[#011627]">
                      {activeDiscovery.services.slice(0, 4).map((srv) => (
                        <li
                          key={srv.name}
                          className="flex items-center justify-between gap-2"
                        >
                          <span className="truncate">{srv.name}</span>
                          <span className="text-xs font-semibold text-[#011627]/65 tabular-figures whitespace-nowrap">
                            {srv.startingPriceInr}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-[#011627]/10 flex flex-col gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate(activeDiscovery.route)}
                    className="w-full py-3.5 px-5 bg-[#011627] hover:bg-[#FF0055] text-white text-sm font-semibold transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap"
                  >
                    Explore {activeDiscovery.name}
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      activeDiscovery.id === 'bridal'
                        ? onOpenBridalModal()
                        : onBookService(activeDiscovery.name)
                    }
                    className="w-full py-2.5 px-5 text-xs font-semibold tracking-wide text-[#011627] hover:text-[#FF0055] transition-colors"
                  >
                    {activeDiscovery.id === 'bridal'
                      ? 'Plan Your Bridal Consultation'
                      : `Enquire for ${activeDiscovery.name}`}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 03: HAIR – THE HAIR TRANSFORMATION STUDIO
         ===================================================================== */}
      <section className="relative bg-[#011627] text-[#F6F7F8] py-20 md:py-28 overflow-hidden">
        {/* Flowing hair-inspired Neon Mint vector lines */}
        <svg
          className="pointer-events-none absolute top-0 right-0 w-[680px] h-[420px] opacity-30"
          viewBox="0 0 680 420"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M40 -20 C160 120 340 60 440 210 C510 315 620 280 700 360"
            stroke="#00FFA6"
            strokeWidth="1.2"
          />
          <path
            d="M110 -20 C220 110 390 50 490 200 C560 305 640 270 720 350"
            stroke="#FF0055"
            strokeWidth="0.9"
            strokeOpacity="0.7"
          />
        </svg>

        <div className="relative max-w-[1400px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Oversized 60% Editorial Portrait */}
            <div className="lg:col-span-7 relative min-h-[480px] lg:min-h-[680px]">
              <EditorialMedia
                variant="hair-main"
                alt="Indian woman with dimensional espresso and warm caramel balayage waves at KALA & CO. Hair Studio"
                className="w-full h-full min-h-[480px] lg:min-h-[680px]"
              />
              <div className="absolute top-6 left-6 bg-[#011627]/85 backdrop-blur-sm px-4 py-2 border border-white/15">
                <span className="text-xs font-semibold tracking-[0.18em] uppercase text-[#00FFA6]">
                  03 · The Hair Transformation Studio
                </span>
              </div>
            </div>

            {/* Narrow Contrasting Editorial Column */}
            <div className="lg:col-span-5 flex flex-col justify-between py-2">
              <div className="space-y-5">
                <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.04]">
                  A New Look.{' '}
                  <span className="text-[#FF0055]">A New Energy.</span>
                </h2>
                <p className="text-base text-[#F6F7F8]/80 leading-relaxed">
                  {hairPillar.summary}
                </p>

                <div className="pt-4 border-t border-white/15 divide-y divide-white/10">
                  {hairPillar.services.map((srv) => (
                    <div
                      key={srv.name}
                      className="py-3.5 flex items-baseline justify-between gap-4"
                    >
                      <div>
                        <h3 className="text-sm sm:text-base font-semibold text-[#F6F7F8]">
                          {srv.name}
                        </h3>
                        <p className="text-xs text-[#F6F7F8]/60 mt-0.5 line-clamp-1">
                          {srv.duration}
                        </p>
                      </div>
                      <span className="text-sm font-semibold text-[#00FFA6] tabular-figures whitespace-nowrap">
                        From {srv.startingPriceInr}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-8 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('/services/hair')}
                  className="px-7 py-3.5 bg-[#FF0055] hover:bg-[#df004b] text-white text-sm font-semibold transition-colors inline-flex items-center gap-2 whitespace-nowrap"
                >
                  Explore Hair Services
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onBookService('Hair')}
                  className="px-6 py-3.5 border border-white/25 hover:border-[#00FFA6] text-[#F6F7F8] hover:text-[#00FFA6] text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  Book Hair Session
                </button>
              </div>
            </div>
          </div>

          {/* Horizontal Hairstyle Editorial Strip */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 pt-10 border-t border-white/10">
            <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6 items-center bg-[#062138] p-5 border border-white/10">
              <EditorialMedia
                variant="hair-closeup"
                alt="Close-up editorial texture of lustrous Indian styled hair waves"
                className="aspect-[4/3] w-full"
              />
              <div className="space-y-2.5 pr-2">
                <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#00FFA6]">
                  Texture &amp; Dimension
                </p>
                <h3 className="text-xl font-bold text-[#F6F7F8]">
                  Hand-Painted Balayage &amp; Silk Gloss
                </h3>
                <p className="text-sm text-[#F6F7F8]/75 leading-relaxed">
                  Custom undertone colour work engineered for natural shine and
                  effortless movement through Mumbai’s seasons.
                </p>
              </div>
            </div>

            <div className="bg-[#062138] p-6 border border-white/10 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#FF7700]">
                  Scalp &amp; Hair Spa
                </p>
                <h3 className="font-editorial italic text-2xl text-[#F6F7F8] mt-2">
                  Restorative Moisture Rituals
                </h3>
                <p className="text-sm text-[#F6F7F8]/70 mt-3 leading-relaxed">
                  Pair any haircut or colour appointment with a 50-minute
                  botanical steam hair spa.
                </p>
              </div>
              <p className="text-sm font-semibold text-[#00FFA6] tabular-figures pt-4">
                Hair Spa · Starting ₹2,400
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 04: NAILS – THE NAIL ART PLAYGROUND
         ===================================================================== */}
      <section className="bg-[#F6F7F8] py-20 md:py-28">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#FF7700] mb-3">
                04 · The Nail Art Playground
              </p>
              <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#011627] leading-[1.06]">
                Your Style, Down to the Last Detail.
              </h2>
            </div>
            <div className="lg:col-span-5 flex flex-col sm:items-end gap-4">
              <p className="text-base text-[#011627]/75 lg:text-right max-w-md">
                {nailsPillar.summary}
              </p>
              <button
                type="button"
                onClick={() => onNavigate('/services/nails')}
                className="inline-flex items-center gap-2 text-sm font-bold text-[#FF0055] hover:text-[#011627] transition-colors whitespace-nowrap"
              >
                Discover Nail Artistry
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Irregular 3-Proportion Editorial Composition + Interactive Nail Gallery */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Large Primary Manicure Photograph */}
            <div className="lg:col-span-6 space-y-6">
              <div className="relative">
                <EditorialMedia
                  variant="nails-main"
                  alt="Luxury Indian manicure session with vibrant coral-tangerine and pink nail finishes on stone bar"
                  className="aspect-[4/3] w-full"
                />
                <div
                  className="hidden sm:block absolute -bottom-3 -right-3 w-24 h-24 border-b-2 border-r-2 border-[#FF7700] pointer-events-none"
                  aria-hidden="true"
                />
              </div>

              {/* Services placed directly alongside imagery */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-4 pt-3">
                {nailsPillar.services.map((srv) => (
                  <div
                    key={srv.name}
                    className="border-t border-[#011627]/15 pt-3"
                  >
                    <p className="text-sm font-bold text-[#011627]">{srv.name}</p>
                    <p className="text-xs text-[#011627]/60 tabular-figures mt-0.5">
                      From {srv.startingPriceInr}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Interactive Nail Inspiration Selector + Asymmetric Detail Plates */}
            <div className="lg:col-span-6 space-y-6">
              <div className="bg-[#011627] text-[#F6F7F8] p-7 sm:p-9 space-y-6">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#00FFA6]">
                    Interactive Nail Inspiration
                  </p>
                  <span className="text-xs text-[#F6F7F8]/60 tabular-figures">
                    Select a signature finish
                  </span>
                </div>

                {/* Selectable Style Buttons */}
                <div className="flex flex-wrap gap-2">
                  {NAIL_STYLE_LOOKS.map((look, idx) => {
                    const active = idx === activeNailIdx;
                    return (
                      <button
                        key={look.id}
                        type="button"
                        onClick={() => setActiveNailIdx(idx)}
                        className={`px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                          active
                            ? 'bg-[#FF7700] text-[#011627]'
                            : 'bg-white/10 text-[#F6F7F8]/85 hover:bg-white/20'
                        }`}
                      >
                        {look.name}
                      </button>
                    );
                  })}
                </div>

                {/* Selected Nail Look Artwork & Spec */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center pt-2 border-t border-white/10">
                  {/* Bespoke Sculpted Nail Palette Visual */}
                  <div className="sm:col-span-5 bg-[#062138] p-6 flex items-end justify-center gap-3 min-h-[168px]">
                    {activeNailStyle.swatches.map((hex, i) => (
                      <div key={hex + i} className="flex flex-col items-center gap-2">
                        <div
                          className="w-8 rounded-t-full border border-white/20 transition-all duration-300"
                          style={{
                            height: i === 1 ? '92px' : '74px',
                            backgroundColor: hex,
                          }}
                          aria-hidden="true"
                        />
                        <span className="text-[10px] text-[#F6F7F8]/55 uppercase tracking-wider">
                          0{i + 1}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="sm:col-span-7 space-y-3">
                    <p className="text-xs uppercase tracking-[0.14em] text-[#FF7700] font-semibold">
                      {activeNailStyle.finish}
                    </p>
                    <h3 className="text-2xl font-bold text-[#F6F7F8]">
                      {activeNailStyle.name}
                    </h3>
                    <p className="text-sm text-[#F6F7F8]/80 leading-relaxed">
                      {activeNailStyle.note}
                    </p>
                    <p className="text-xs text-[#F6F7F8]/60">
                      {activeNailStyle.paletteLabel}
                    </p>
                    <div className="pt-2 flex items-center justify-between gap-4">
                      <span className="text-sm font-bold text-[#00FFA6] tabular-figures">
                        From {activeNailStyle.startingPriceInr}
                      </span>
                      <button
                        type="button"
                        onClick={() => onBookService('Nails')}
                        className="text-xs font-semibold text-white underline underline-offset-4 hover:text-[#00FFA6]"
                      >
                        Book this look
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Asymmetric Twin Detail Strip */}
              <div className="grid grid-cols-12 gap-6 items-stretch">
                <div className="col-span-7">
                  <EditorialMedia
                    variant="essentials-main"
                    alt="Close-up manicure tools and nail finishes at KALA & CO."
                    className="aspect-[16/10] w-full h-full"
                  />
                </div>
                <div className="col-span-5 bg-white border border-[#011627]/10 p-5 flex flex-col justify-between">
                  <span className="text-xs font-semibold uppercase tracking-[0.15em] text-[#FF0055]">
                    Sterile Care
                  </span>
                  <p className="text-sm font-semibold text-[#011627] leading-snug mt-3">
                    Single-client sanitised nail kits &amp; gentle soak-off care.
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate('/services/nails')}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#011627] hover:text-[#FF0055]"
                  >
                    Full Nail Menu <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 05: FACIALS – THE SKINCARE EDIT
         ===================================================================== */}
      <section className="bg-white py-20 md:py-28 border-y border-[#011627]/10">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            {/* Left: Large Serene Indian Skincare Portrait */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              <div>
                <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#011627]/60 mb-3">
                  05 · The Skincare Edit
                </p>
                <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#011627] leading-[1.06]">
                  Your Skin Deserves a Moment.
                </h2>
                <p className="mt-4 text-base text-[#011627]/75 leading-relaxed">
                  {facialsPillar.summary}
                </p>
              </div>

              <div className="relative flex-1 min-h-[380px]">
                <EditorialMedia
                  variant="facials-main"
                  alt="Indian skincare editorial portrait showcasing calm hydrated bare skin"
                  className="w-full h-full min-h-[380px]"
                />
                <div className="absolute bottom-5 left-5 right-5 bg-white/95 backdrop-blur-sm p-5 border border-[#011627]/10">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#011627]/60">
                    <span className="font-semibold uppercase tracking-[0.14em] text-[#011627]">
                      Selected Ritual
                    </span>
                    <span className="tabular-figures">{activeFacial.duration}</span>
                  </div>
                  <p className="font-display text-lg font-bold text-[#011627] mt-1">
                    {activeFacial.name}
                  </p>
                  <p className="text-xs sm:text-sm text-[#011627]/75 mt-1 leading-relaxed">
                    {activeFacial.description}
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Interactive Vertical Treatment Selector */}
            <div className="lg:col-span-7 flex flex-col justify-between bg-[#F6F7F8] p-7 sm:p-10">
              <div>
                <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#011627]/15">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#011627]/60">
                    Select a Facial Experience
                  </span>
                  <span className="text-xs font-semibold text-[#FF7700]">
                    Private Acoustic Suites
                  </span>
                </div>

                <div className="divide-y divide-[#011627]/10">
                  {facialsPillar.services.map((srv, idx) => {
                    const isSelected = idx === activeFacialIdx;
                    return (
                      <button
                        key={srv.name}
                        type="button"
                        onClick={() => setActiveFacialIdx(idx)}
                        className={`w-full text-left py-5 px-4 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                          isSelected
                            ? 'bg-[#011627] text-[#F6F7F8]'
                            : 'hover:bg-white text-[#011627]'
                        }`}
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-3">
                            <span
                              className={`text-xs font-bold tabular-figures ${
                                isSelected ? 'text-[#00FFA6]' : 'text-[#011627]/45'
                              }`}
                            >
                              0{idx + 1}
                            </span>
                            <span className="font-display text-lg font-bold">
                              {srv.name}
                            </span>
                          </div>
                          {isSelected && (
                            <p className="text-xs sm:text-sm text-[#F6F7F8]/80 pl-7 max-w-xl leading-relaxed">
                              {srv.description}
                            </p>
                          )}
                        </div>

                        <div className="pl-7 sm:pl-0 flex sm:flex-col items-baseline sm:items-end gap-3 sm:gap-0.5 shrink-0">
                          <span
                            className={`text-sm font-bold tabular-figures ${
                              isSelected ? 'text-[#00FFA6]' : 'text-[#011627]'
                            }`}
                          >
                            From {srv.startingPriceInr}
                          </span>
                          <span
                            className={`text-xs ${
                              isSelected ? 'text-[#F6F7F8]/60' : 'text-[#011627]/55'
                            }`}
                          >
                            {srv.duration}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-8 mt-6 border-t border-[#011627]/15 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('/services/facials')}
                  className="px-7 py-3.5 bg-[#011627] hover:bg-[#FF0055] text-white text-sm font-semibold transition-colors inline-flex items-center gap-2 whitespace-nowrap"
                >
                  Explore Facial Experiences
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onBookService('Facials')}
                  className="text-sm font-semibold text-[#011627] hover:text-[#FF0055] underline underline-offset-4"
                >
                  Request Skincare Consultation
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 06: BEAUTY ESSENTIALS – THE EVERYDAY BEAUTY COLLECTION
         ===================================================================== */}
      <section className="bg-[#F6F7F8] py-20 md:py-28">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#FF0055]">
                06 · The Everyday Beauty Collection
              </p>
              <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#011627] leading-[1.06]">
                Every Detail Makes the Difference.
              </h2>
              <p className="text-base text-[#011627]/75 leading-relaxed">
                {essentialsPillar.summary}
              </p>

              {/* Compact Horizontal Visual Service Explorer */}
              <div className="pt-3 flex flex-wrap gap-2">
                {essentialsPillar.services.map((srv, idx) => {
                  const active = idx === activeEssentialIdx;
                  return (
                    <button
                      key={srv.name}
                      type="button"
                      onClick={() => setActiveEssentialIdx(idx)}
                      className={`px-3.5 py-2 text-xs font-semibold border transition-colors whitespace-nowrap ${
                        active
                          ? 'bg-[#FF0055] border-[#FF0055] text-white'
                          : 'bg-white border-[#011627]/15 text-[#011627] hover:border-[#011627]'
                      }`}
                    >
                      {srv.name}
                    </button>
                  );
                })}
              </div>

              <div className="bg-white border border-[#011627]/10 p-6 space-y-3">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-xl font-bold text-[#011627]">
                    {activeEssential.name}
                  </h3>
                  <span className="text-sm font-bold text-[#FF7700] tabular-figures whitespace-nowrap">
                    From {activeEssential.startingPriceInr}
                  </span>
                </div>
                <p className="text-sm text-[#011627]/75 leading-relaxed">
                  {activeEssential.description}
                </p>
                <p className="text-xs text-[#011627]/55">
                  Session time: {activeEssential.duration}
                </p>
              </div>

              <div className="pt-2 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('/services/beauty-essentials')}
                  className="px-7 py-3.5 bg-[#011627] hover:bg-[#FF0055] text-white text-sm font-semibold transition-colors inline-flex items-center gap-2 whitespace-nowrap"
                >
                  Explore Beauty Essentials
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onBookService('Beauty Essentials')}
                  className="px-6 py-3.5 border border-[#011627]/25 hover:border-[#011627] text-[#011627] text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  Book Grooming
                </button>
              </div>
            </div>

            {/* Right: Horizontal Editorial Composition with Overlapping Labels */}
            <div className="lg:col-span-7 grid grid-cols-12 gap-4 items-center">
              <div className="col-span-8 relative">
                <EditorialMedia
                  variant="essentials-main"
                  alt="Everyday beauty essentials, makeup brushes and brow grooming at KALA & CO."
                  className="aspect-[4/3] w-full"
                />
                <div className="absolute -bottom-5 left-6 bg-[#011627] text-white px-5 py-3">
                  <p className="text-xs uppercase tracking-[0.16em] text-[#00FFA6]">
                    Signature Makeup &amp; Brows
                  </p>
                </div>
              </div>
              <div className="col-span-4 space-y-4">
                <div className="bg-[#FF0055] text-white p-5">
                  <p className="text-xs uppercase tracking-[0.16em] opacity-85">
                    Everyday Polish
                  </p>
                  <p className="font-editorial italic text-xl mt-2 leading-snug">
                    Clean lines, soft focus, effortless confidence.
                  </p>
                </div>
                <EditorialMedia
                  variant="hero-cover"
                  alt="Editorial Indian eye and lip makeup closeup"
                  className="aspect-square w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 07: SPA & WELLNESS – THE RESET EXPERIENCE
         ===================================================================== */}
      <section className="bg-[#011627] text-[#F6F7F8] py-20 md:py-28">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
          {/* Full-width cinematic sanctuary canvas with overlapping vertical editorial panel */}
          <div className="relative grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-9 relative min-h-[380px] sm:min-h-[480px]">
              <EditorialMedia
                variant="spa-main"
                alt="Tranquil midnight sanctuary spa and aromatherapy wellness retreat at KALA & CO."
                className="w-full h-full min-h-[380px] sm:min-h-[480px]"
              />
              <div className="absolute top-6 left-6">
                <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#00FFA6]">
                  07 · The Reset Experience
                </p>
              </div>
            </div>

            {/* Overlapping Vertical Editorial Panel */}
            <div className="lg:col-span-4 lg:-ml-24 relative z-10 my-auto bg-[#062138] border border-[#00FFA6]/25 p-8 sm:p-10 space-y-5 shadow-xl">
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold leading-[1.15] text-[#F6F7F8]">
                Slow Down.
                <br />
                Switch Off.
                <br />
                <span className="italic text-[#00FFA6]">Feel Good.</span>
              </h2>
              <p className="text-sm sm:text-base text-[#F6F7F8]/80 leading-relaxed">
                {spaPillar.summary}
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('/services/spa-wellness')}
                  className="px-6 py-3.5 bg-[#00FFA6] hover:bg-[#00e494] text-[#011627] text-sm font-bold transition-colors whitespace-nowrap"
                >
                  Explore Spa &amp; Wellness
                </button>
              </div>
            </div>
          </div>

          {/* Horizontal Interactive Spa Experience Timeline */}
          <div className="mt-14 pt-10 border-t border-white/10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#00FFA6]">
                Wellness Ritual Journey · Select a step
              </p>
              <p className="text-xs text-[#F6F7F8]/65 tabular-figures">
                {activeSpa.name} · {activeSpa.duration} · From {activeSpa.startingPriceInr}
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
              {spaPillar.services.map((ritual, idx) => {
                const active = idx === activeSpaIdx;
                return (
                  <button
                    key={ritual.name}
                    type="button"
                    onClick={() => setActiveSpaIdx(idx)}
                    className={`text-left p-4 border transition-colors ${
                      active
                        ? 'bg-[#062138] border-[#00FFA6] text-[#F6F7F8]'
                        : 'bg-transparent border-white/15 text-[#F6F7F8]/70 hover:border-white/40 hover:text-[#F6F7F8]'
                    }`}
                  >
                    <span
                      className={`text-[11px] font-bold tabular-figures ${
                        active ? 'text-[#00FFA6]' : 'text-[#F6F7F8]/45'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <p className="text-sm font-semibold mt-1.5 leading-snug">
                      {ritual.name}
                    </p>
                    <p className="text-xs text-[#F6F7F8]/55 mt-1 tabular-figures">
                      {ritual.startingPriceInr}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 bg-[#062138]/70 border border-white/10 p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-1.5 max-w-2xl">
                <h3 className="text-xl font-bold text-[#F6F7F8]">
                  {activeSpa.name}
                </h3>
                <p className="text-sm text-[#F6F7F8]/80 leading-relaxed">
                  {activeSpa.description}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onBookService('Spa & Wellness')}
                className="px-6 py-3 border border-[#00FFA6] text-[#00FFA6] hover:bg-[#00FFA6] hover:text-[#011627] text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                Reserve Spa Suite
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 08: BRIDAL MAKEUP – THE INDIAN BRIDAL EDITORIAL
         ===================================================================== */}
      <section className="relative bg-[#011627] text-[#F6F7F8] py-20 md:py-28 border-t border-white/10 overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left: Large Cinematic Indian Bridal Portrait + Overlapping Look Strip */}
            <div className="lg:col-span-6 space-y-5">
              <div className="relative min-h-[480px] sm:min-h-[580px]">
                <EditorialMedia
                  variant="bridal-main"
                  alt="Indian Bridal Makeup Editorial portrait at KALA & CO. Bridal Atelier"
                  className="w-full h-full min-h-[480px] sm:min-h-[580px]"
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#011627] via-[#011627]/45 to-transparent p-7">
                  <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#FF7700]">
                    08 · The Indian Bridal Editorial
                  </p>
                  <p className="font-editorial italic text-2xl sm:text-3xl text-[#F6F7F8] mt-1">
                    Timeless Heritage. Contemporary Glow.
                  </p>
                </div>
              </div>

              {/* Overlapping strip of bridal styling facets */}
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-[#062138] border border-white/10 p-4">
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#FF7700] font-semibold">
                    Ceremony
                  </p>
                  <p className="text-sm font-semibold mt-1">
                    Luminous Bridal Skin
                  </p>
                </div>
                <div className="bg-[#062138] border border-white/10 p-4">
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#FF0055] font-semibold">
                    Hairstyling
                  </p>
                  <p className="text-sm font-semibold mt-1">
                    Floral &amp; Dupatta Setting
                  </p>
                </div>
                <div className="bg-[#062138] border border-white/10 p-4">
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#00FFA6] font-semibold">
                    Pre-Wedding
                  </p>
                  <p className="text-sm font-semibold mt-1">
                    Haldi, Mehendi &amp; Sangeet
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Contrasting Editorial Bridal Panel */}
            <div className="lg:col-span-6 bg-[#F6F7F8] text-[#011627] p-8 sm:p-12 flex flex-col justify-between">
              <div className="space-y-6">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#FF0055]">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Private Bridal Atelier</span>
                </div>

                <h2 className="font-editorial text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.06] text-[#011627]">
                  The Bride. The Beauty.{' '}
                  <span className="italic text-[#FF0055]">The Moment.</span>
                </h2>

                <p className="text-base text-[#011627]/80 leading-relaxed">
                  {bridalPillar.summary}
                </p>

                <div className="pt-4 border-t border-[#011627]/15 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">
                  {bridalPillar.services.map((srv) => (
                    <div key={srv.name} className="space-y-1">
                      <h3 className="text-sm font-bold text-[#011627]">
                        {srv.name}
                      </h3>
                      <p className="text-xs text-[#011627]/70 leading-relaxed">
                        {srv.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-8 mt-8 border-t border-[#011627]/15 space-y-4">
                <p className="text-xs text-[#011627]/65">
                  Every bridal itinerary is quoted individually following a
                  private consultation tailored to your events, timings, and
                  venue requirements.
                </p>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={onOpenBridalModal}
                    className="px-7 py-4 bg-[#FF0055] hover:bg-[#df004b] text-white text-sm font-semibold tracking-wide transition-colors whitespace-nowrap"
                  >
                    Plan Your Bridal Look
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('/services/bridal')}
                    className="px-6 py-4 border border-[#011627] text-[#011627] hover:bg-[#011627] hover:text-white text-sm font-semibold transition-colors whitespace-nowrap"
                  >
                    Explore Bridal Atelier
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
