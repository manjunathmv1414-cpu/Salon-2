import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  X,
  ChevronLeft,
  ChevronRight,
  Instagram,
} from 'lucide-react';
import {
  LOOKBOOK_ITEMS,
  STUDIO_HOTSPOTS,
  TEAM_SPECIALTIES,
  JOURNAL_ARTICLES,
  GUEST_STORIES,
  STUDIO_CONTACT,
  RoutePath,
} from '../data/salonData';
import { EditorialMedia } from './EditorialMedia';
import { BookingSection } from './BookingSection';

interface HomeExperienceSectionsProps {
  onNavigate: (route: RoutePath) => void;
  onOpenBridalModal: () => void;
  onBookService: (serviceName: string) => void;
}

const LOOKBOOK_CATEGORIES = [
  'All',
  'Hair Transformations',
  'Nail Artistry',
  'Skincare',
  'Beauty Essentials',
  'Spa Experiences',
  'Bridal Makeup',
] as const;

const STUDIO_PILLARS = [
  {
    index: '01',
    title: 'Personalised Beauty Experiences',
    detail:
      'Every appointment starts with a one-on-one conversation about your natural texture, undertones, and daily routine.',
    accent: '#FF0055',
  },
  {
    index: '02',
    title: 'Attention to Individual Preferences',
    detail:
      'Whether you love bold editorial colour or barely-there softness, we tailor finish and intensity strictly to your comfort.',
    accent: '#00FFA6',
  },
  {
    index: '03',
    title: 'Six Disciplines Under One Roof',
    detail:
      'Seamless coordination across Hair, Nails, Facials, Beauty Essentials, Spa & Wellness, and Indian Bridal Makeup.',
    accent: '#FF7700',
  },
  {
    index: '04',
    title: 'Calm, Architectural Studio Space',
    detail:
      'Natural daylight mirrors, acoustic private skincare suites, and a quiet midnight spa wing in Bandra West.',
    accent: '#00FFA6',
  },
  {
    index: '05',
    title: 'Hygienic Professional Craft',
    detail:
      'Sterilised stainless implements, fresh organic linens per client, and curated luxury formulations.',
    accent: '#FF0055',
  },
  {
    index: '06',
    title: 'Client-Focused Hospitality',
    detail:
      'Unhurried appointments, transparent INR consultations, and attentive concierge support from enquiry to finish.',
    accent: '#FF7700',
  },
];

export const HomeExperienceSections: React.FC<HomeExperienceSectionsProps> = ({
  onNavigate,
  onOpenBridalModal,
  onBookService,
}) => {
  const [lookbookFilter, setLookbookFilter] = useState<string>('All');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [activeHotspotIdx, setActiveHotspotIdx] = useState(0);
  const [activeStoryIdx, setActiveStoryIdx] = useState(0);

  const filteredLookbook =
    lookbookFilter === 'All'
      ? LOOKBOOK_ITEMS
      : LOOKBOOK_ITEMS.filter((item) => item.category === lookbookFilter);

  const activeHotspot = STUDIO_HOTSPOTS[activeHotspotIdx];
  const activeStory = GUEST_STORIES[activeStoryIdx];

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (lightboxIdx === null) return;
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev + 1) % filteredLookbook.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredLookbook.length) % filteredLookbook.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIdx, filteredLookbook.length]);

  return (
    <>
      {/* =====================================================================
          SECTION 09: BEAUTY IN MOTION – THE VISUAL LOOKBOOK
         ===================================================================== */}
      <section className="bg-[#F6F7F8] py-20 md:py-28">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#FF0055] mb-3">
                09 · Beauty in Motion
              </p>
              <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#011627]">
                The Visual Lookbook.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/gallery')}
              className="inline-flex items-center gap-2 text-sm font-bold text-[#011627] hover:text-[#FF0055] transition-colors whitespace-nowrap"
            >
              Open Full Lookbook
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          {/* Interactive Filter Controls */}
          <div className="flex flex-wrap gap-2 mb-10">
            {LOOKBOOK_CATEGORIES.map((category) => {
              const active = lookbookFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setLookbookFilter(category);
                    setLightboxIdx(null);
                  }}
                  className={`px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#011627] text-[#00FFA6]'
                      : 'bg-white text-[#011627]/80 border border-[#011627]/15 hover:border-[#011627]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Asymmetrical Editorial Collage */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-5">
            {filteredLookbook.map((item, idx) => {
              const spanClass =
                item.aspect === 'wide'
                  ? 'lg:col-span-6 aspect-[16/10]'
                  : item.aspect === 'tall'
                  ? 'lg:col-span-4 aspect-[3/4]'
                  : 'lg:col-span-4 aspect-square';

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  className={`group relative overflow-hidden text-left bg-[#011627] focus-visible:outline-2 focus-visible:outline-[#FF0055] ${spanClass}`}
                >
                  <EditorialMedia
                    variant={item.mediaVariant}
                    alt={item.title}
                    className="w-full h-full"
                    imgClassName="group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#011627]/95 via-[#011627]/45 to-transparent p-5">
                    <p className="text-[11px] uppercase tracking-[0.16em] text-[#00FFA6] font-semibold">
                      {item.category}
                    </p>
                    <p className="text-base font-bold text-[#F6F7F8] mt-0.5">
                      {item.title}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Lightbox */}
        {lightboxIdx !== null && filteredLookbook[lightboxIdx] && (
          <div
            className="fixed inset-0 z-50 bg-[#011627]/95 flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label="Lookbook photo preview"
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close preview"
              className="absolute top-6 right-6 p-3 text-[#F6F7F8] hover:text-[#00FFA6]"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-12 bg-[#062138] border border-white/15 overflow-hidden">
              <div className="md:col-span-7 aspect-[4/3] md:aspect-auto md:min-h-[460px]">
                <EditorialMedia
                  variant={filteredLookbook[lightboxIdx].mediaVariant}
                  alt={filteredLookbook[lightboxIdx].title}
                  className="w-full h-full"
                />
              </div>
              <div className="md:col-span-5 p-7 sm:p-8 flex flex-col justify-between text-[#F6F7F8]">
                <div className="space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#00FFA6]">
                    {filteredLookbook[lightboxIdx].category}
                  </p>
                  <h3 className="text-2xl font-bold">
                    {filteredLookbook[lightboxIdx].title}
                  </h3>
                  <p className="text-sm text-[#F6F7F8]/80 leading-relaxed">
                    {filteredLookbook[lightboxIdx].caption}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-white/15 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIdx(
                          (lightboxIdx - 1 + filteredLookbook.length) %
                            filteredLookbook.length
                        )
                      }
                      aria-label="Previous look"
                      className="p-2.5 border border-white/20 hover:border-[#00FFA6] text-white"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIdx(
                          (lightboxIdx + 1) % filteredLookbook.length
                        )
                      }
                      aria-label="Next look"
                      className="p-2.5 border border-white/20 hover:border-[#00FFA6] text-white"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                  <span className="text-xs text-[#F6F7F8]/60 tabular-figures">
                    {lightboxIdx + 1} / {filteredLookbook.length}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* =====================================================================
          SECTION 10: INSIDE THE BEAUTY STUDIO – PANORAMIC HOTSPOT EXPLORER
         ===================================================================== */}
      <section className="bg-white py-20 md:py-28 border-y border-[#011627]/10">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#011627]/60 mb-3">
                10 · Inside the Beauty Studio
              </p>
              <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#011627]">
                Step Into Your Beauty Space.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base text-[#011627]/75 leading-relaxed">
                Select any numbered studio zone on the architectural view to
                explore our Pali Hill, Bandra West spaces.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Panoramic Studio Visual with Interactive Spatial Hotspots */}
            <div className="lg:col-span-8 relative min-h-[360px] sm:min-h-[480px] bg-[#011627] overflow-hidden">
              <EditorialMedia
                variant={activeHotspot.mediaVariant}
                alt={activeHotspot.title}
                className="w-full h-full min-h-[360px] sm:min-h-[480px]"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-[#011627]/30"
                aria-hidden="true"
              />

              {/* Architectural floor grid overlay */}
              <svg
                className="pointer-events-none absolute inset-0 w-full h-full opacity-35"
                viewBox="0 0 800 480"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <line x1="0" y1="240" x2="800" y2="240" stroke="#00FFA6" strokeWidth="0.6" strokeDasharray="4 6" />
                <line x1="400" y1="0" x2="400" y2="480" stroke="#00FFA6" strokeWidth="0.6" strokeDasharray="4 6" />
              </svg>

              {/* Interactive Hotspot Markers */}
              {STUDIO_HOTSPOTS.map((spot, idx) => {
                const isSelected = idx === activeHotspotIdx;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setActiveHotspotIdx(idx)}
                    style={{ left: `${spot.xPercent}%`, top: `${spot.yPercent}%` }}
                    aria-label={`Inspect ${spot.label}`}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 font-display text-xs font-bold tabular-figures transition-transform duration-200 flex items-center justify-center border ${
                      isSelected
                        ? 'bg-[#FF0055] border-[#00FFA6] text-white scale-110 shadow-lg'
                        : 'bg-[#011627]/90 border-white/50 text-[#F6F7F8] hover:border-[#00FFA6] hover:scale-105'
                    }`}
                  >
                    {spot.shortCode}
                  </button>
                );
              })}

              <div className="absolute bottom-4 left-4 bg-[#011627]/90 text-[#F6F7F8] px-4 py-2 text-xs font-medium">
                Active Zone: {activeHotspot.shortCode} · {activeHotspot.label}
              </div>
            </div>

            {/* Active Interior Space Detail Panel */}
            <div className="lg:col-span-4 bg-[#F6F7F8] border border-[#011627]/10 p-7 sm:p-8 flex flex-col justify-between">
              <div className="space-y-5">
                <div className="flex flex-wrap gap-1.5">
                  {STUDIO_HOTSPOTS.map((spot, idx) => (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => setActiveHotspotIdx(idx)}
                      className={`px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                        idx === activeHotspotIdx
                          ? 'bg-[#011627] text-[#00FFA6]'
                          : 'bg-white text-[#011627]/70 hover:text-[#011627]'
                      }`}
                    >
                      {spot.label}
                    </button>
                  ))}
                </div>

                <div className="pt-4 border-t border-[#011627]/10 space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FF0055]">
                    Zone {activeHotspot.shortCode}
                  </p>
                  <h3 className="text-2xl font-extrabold text-[#011627]">
                    {activeHotspot.title}
                  </h3>
                  <p className="text-sm text-[#011627]/75 leading-relaxed">
                    {activeHotspot.description}
                  </p>
                  <p className="text-xs font-semibold text-[#011627] pt-2">
                    Studio detail · {activeHotspot.highlight}
                  </p>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-[#011627]/10">
                <button
                  type="button"
                  onClick={() => onNavigate('/about')}
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#011627] hover:text-[#FF0055] transition-colors"
                >
                  Discover Our Studio Story
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 11: THE PEOPLE BEHIND THE BEAUTY – HORIZONTAL EDITORIAL
         ===================================================================== */}
      <section className="bg-[#F6F7F8] py-20 md:py-28">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-6">
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#FF0055]">
                11 · The People Behind the Beauty
              </p>
              <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#011627] leading-[1.06]">
                Beauty Is Personal. So Is Our Approach.
              </h2>
              <p className="text-base text-[#011627]/75 leading-relaxed">
                Our studio brings together dedicated specialists across hair
                design, nail artistry, skincare, wellness therapy, and Indian
                bridal makeup—united by calm listening and craft discipline.
              </p>
              <EditorialMedia
                variant="team-main"
                alt="KALA & CO. specialist hair and beauty craft in Mumbai"
                className="aspect-[4/3] w-full"
              />
              <button
                type="button"
                onClick={() => onNavigate('/team')}
                className="inline-flex items-center gap-2 text-sm font-bold text-[#011627] hover:text-[#FF0055] transition-colors"
              >
                Meet Our Studio Specialists
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Horizontal Editorial Profile Rows (NOT identical profile cards) */}
            <div className="lg:col-span-7 divide-y divide-[#011627]/15 border-t border-b border-[#011627]/15">
              {TEAM_SPECIALTIES.map((team, idx) => (
                <div
                  key={team.id}
                  className="py-7 grid grid-cols-1 sm:grid-cols-12 gap-4 items-start"
                >
                  <div className="sm:col-span-5 space-y-1">
                    <span className="text-xs font-bold tabular-figures text-[#011627]/45">
                      0{idx + 1}
                    </span>
                    <h3 className="text-xl font-bold text-[#011627]">
                      {team.roleTitle}
                    </h3>
                    <p className="text-xs font-medium text-[#FF0055]">
                      {team.discipline}
                    </p>
                  </div>
                  <div className="sm:col-span-7 space-y-3">
                    <p className="text-sm text-[#011627]/80 leading-relaxed">
                      {team.studioApproach}
                    </p>
                    <p className="text-xs text-[#011627]/60">
                      {team.focusAreas.join(' · ')}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 12: WHY OUR BEAUTY STUDIO – MIDNIGHT NAVY MANIFESTO
         ===================================================================== */}
      <section className="bg-[#011627] text-[#F6F7F8] py-20 md:py-28">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
          <div className="max-w-3xl mb-16">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#00FFA6] mb-4">
              12 · Why KALA &amp; CO.
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.04]">
              Not Just a Beauty Appointment.{' '}
              <span className="font-editorial italic font-medium text-[#FF0055]">
                A Better Experience.
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10 border-t border-white/15 pt-12">
            {STUDIO_PILLARS.map((pillar) => (
              <div key={pillar.index} className="space-y-3">
                <div className="flex items-center gap-3">
                  <span
                    className="text-xs font-bold tabular-figures tracking-widest"
                    style={{ color: pillar.accent }}
                  >
                    {pillar.index}
                  </span>
                  <span
                    className="h-[1px] flex-1 bg-white/15"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="text-xl font-bold text-[#F6F7F8]">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#F6F7F8]/75 leading-relaxed">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 13: BEAUTY NOTES – THE EDITORIAL JOURNAL
         ===================================================================== */}
      <section className="bg-[#F6F7F8] py-20 md:py-28">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#FF7700] mb-3">
                13 · Beauty Notes
              </p>
              <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#011627]">
                Beauty Has a Lot to Say.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/journal')}
              className="inline-flex items-center gap-2 text-sm font-bold text-[#011627] hover:text-[#FF0055] transition-colors whitespace-nowrap"
            >
              Read Beauty Journal
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          {/* Varied Editorial Magazine Spread — NOT repetitive blog cards */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Lead Feature Article */}
            <article className="lg:col-span-7 bg-white border border-[#011627]/10 overflow-hidden flex flex-col">
              <EditorialMedia
                variant={JOURNAL_ARTICLES[0].mediaVariant}
                alt={JOURNAL_ARTICLES[0].title}
                className="aspect-[16/10] w-full"
              />
              <div className="p-7 sm:p-9 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs text-[#011627]/60">
                    <span className="font-semibold text-[#FF0055]">
                      {JOURNAL_ARTICLES[0].category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{JOURNAL_ARTICLES[0].readTime}</span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#011627] leading-tight">
                    {JOURNAL_ARTICLES[0].title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#011627]/75 leading-relaxed">
                    {JOURNAL_ARTICLES[0].excerpt}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate(`/journal/${JOURNAL_ARTICLES[0].slug}`)
                  }
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#011627] hover:text-[#FF0055] transition-colors w-fit"
                >
                  Read Article
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>

            {/* Right Column: Three Varied Editorial Articles */}
            <div className="lg:col-span-5 flex flex-col justify-between divide-y divide-[#011627]/15 border-t border-b border-[#011627]/15">
              {JOURNAL_ARTICLES.slice(1).map((article) => (
                <article
                  key={article.slug}
                  className="py-6 grid grid-cols-12 gap-5 items-center"
                >
                  <div className="col-span-4">
                    <EditorialMedia
                      variant={article.mediaVariant}
                      alt={article.title}
                      className="aspect-square w-full"
                    />
                  </div>
                  <div className="col-span-8 space-y-2">
                    <div className="flex items-center gap-2 text-xs text-[#011627]/60">
                      <span className="font-semibold text-[#011627]">
                        {article.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#011627] leading-snug">
                      {article.title}
                    </h3>
                    <button
                      type="button"
                      onClick={() => onNavigate(`/journal/${article.slug}`)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FF0055] hover:text-[#011627] transition-colors"
                    >
                      Read Article <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 14: CLIENT STORIES & BEAUTY EXPERIENCES
         ===================================================================== */}
      <section className="bg-white py-20 md:py-28 border-y border-[#011627]/10">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5">
              <EditorialMedia
                key={activeStory.id}
                variant={activeStory.mediaVariant}
                alt={activeStory.serviceCategory}
                className="aspect-[4/5] w-full"
                showFrameAccent
              />
            </div>

            <div className="lg:col-span-7 space-y-7">
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#FF0055]">
                14 · Real Experiences. Beautiful Moments.
              </p>

              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#011627]/55">
                {activeStory.serviceCategory}
              </p>

              <blockquote className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-medium text-[#011627] leading-[1.18]">
                “{activeStory.headline}”
              </blockquote>

              <p className="text-base sm:text-lg text-[#011627]/75 leading-relaxed max-w-2xl">
                {activeStory.reflection}
              </p>

              <p className="text-xs font-semibold text-[#011627]/60">
                {activeStory.experienceNote}
              </p>

              {/* Smooth Story Controls */}
              <div className="pt-4 flex items-center gap-3">
                {GUEST_STORIES.map((story, idx) => (
                  <button
                    key={story.id}
                    type="button"
                    onClick={() => setActiveStoryIdx(idx)}
                    className={`px-4 py-2 text-xs font-semibold transition-colors ${
                      idx === activeStoryIdx
                        ? 'bg-[#011627] text-[#00FFA6]'
                        : 'bg-[#F6F7F8] text-[#011627]/70 hover:text-[#011627]'
                    }`}
                  >
                    0{idx + 1} · {story.serviceCategory.split(' ')[0]}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 15: SPECIAL BEAUTY EXPERIENCES – CAMPAIGN BANNER
         ===================================================================== */}
      <section className="relative bg-[#011627] text-[#F6F7F8] overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 py-20 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#FF7700]">
                15 · Curated Studio Moments
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.06]">
                A Little Something Special For You.
              </h2>
              <p className="text-base text-[#F6F7F8]/80 leading-relaxed max-w-xl">
                Planning a milestone celebration, seasonal refresh, private
                bridal consultation, or a full-day spa itinerary? Our concierge
                curates custom multi-service journeys tailored to your calendar.
              </p>
              <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-[#00FFA6] pt-1">
                <span>Seasonal Beauty Experiences</span>
                <span aria-hidden="true">·</span>
                <span>Bridal Consultations</span>
                <span aria-hidden="true">·</span>
                <span>Personalised Beauty Journeys</span>
                <span aria-hidden="true">·</span>
                <span>Spa Escapes</span>
              </div>
              <div className="pt-4 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => onBookService('Spa & Wellness')}
                  className="px-7 py-4 bg-[#FF0055] hover:bg-[#df004b] text-white text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  Enquire for Curated Experiences
                </button>
                <button
                  type="button"
                  onClick={onOpenBridalModal}
                  className="px-7 py-4 border border-white/30 hover:border-[#00FFA6] text-[#F6F7F8] hover:text-[#00FFA6] text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  Book Bridal Consultation
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <EditorialMedia
                variant="hair-closeup"
                alt="Special seasonal beauty and bridal styling campaign at KALA & CO."
                className="aspect-[4/3] w-full border border-white/15"
              />
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 16: BOOK YOUR BEAUTY EXPERIENCE
         ===================================================================== */}
      <BookingSection />

      {/* =====================================================================
          SECTION 17: INSTAGRAM BEAUTY WALL
         ===================================================================== */}
      <section className="bg-white py-20 border-t border-[#011627]/10">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#FF0055] mb-2">
                17 · Studio Social Wall
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#011627]">
                Inside {STUDIO_CONTACT.instagramHandle}
              </h2>
            </div>
            <a
              href={STUDIO_CONTACT.social.instagram}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#011627] hover:bg-[#FF0055] text-white text-xs font-semibold tracking-wide transition-colors whitespace-nowrap w-fit"
            >
              <Instagram className="w-4 h-4" />
              Follow {STUDIO_CONTACT.instagramHandle}
            </a>
          </div>

          {/* Irregular Editorial Social Mosaic */}
          <div className="grid grid-cols-2 md:grid-cols-12 gap-3 sm:gap-4">
            <div className="col-span-2 md:col-span-4 aspect-[4/5]">
              <EditorialMedia
                variant="hero-cover"
                alt="Editorial makeup look from KALA & CO. Instagram"
                className="w-full h-full"
              />
            </div>
            <div className="col-span-1 md:col-span-3 flex flex-col gap-3 sm:gap-4">
              <EditorialMedia
                variant="nails-main"
                alt="Nail art detail at KALA & CO."
                className="aspect-square w-full flex-1"
              />
              <div className="bg-[#011627] text-[#F6F7F8] p-5 flex flex-col justify-between">
                <span className="text-[11px] uppercase tracking-[0.16em] text-[#00FFA6] font-semibold">
                  Mumbai Studio
                </span>
                <p className="font-editorial italic text-base mt-2">
                  Daily hair colour, nail art &amp; bridal notes from Pali Hill.
                </p>
              </div>
            </div>
            <div className="col-span-1 md:col-span-5 flex flex-col gap-3 sm:gap-4">
              <EditorialMedia
                variant="hair-closeup"
                alt="Lustrous Indian hair styling waves"
                className="aspect-[16/10] w-full"
              />
              <div className="grid grid-cols-2 gap-3 sm:gap-4 flex-1">
                <EditorialMedia
                  variant="bridal-main"
                  alt="Indian bridal portrait highlight"
                  className="aspect-square w-full h-full"
                />
                <EditorialMedia
                  variant="spa-main"
                  alt="Spa sanctuary ritual moment"
                  className="aspect-square w-full h-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
