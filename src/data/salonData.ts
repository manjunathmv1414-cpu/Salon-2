import heroCoverImg from '../assets/images/hero_indian_beauty_cover_1795608646802.jpg';
import hairEditorialImg from '../assets/images/hair_transformation_editorial_1795608643880.jpg';
import hairCloseupImg from '../assets/images/hair_texture_closeup_1795608646798.jpg';
import nailsStudioImg from '../assets/images/nails_manicure_studio_1795608653856.jpg';

export type RoutePath =
  | '/'
  | '/about'
  | '/services'
  | '/services/hair'
  | '/services/nails'
  | '/services/facials'
  | '/services/beauty-essentials'
  | '/services/spa-wellness'
  | '/services/bridal'
  | '/gallery'
  | '/team'
  | '/journal'
  | `/journal/${string}`
  | '/book'
  | '/contact'
  | '/faq'
  | '/privacy'
  | '/terms';

export const IMAGES = {
  heroCover: heroCoverImg,
  hairEditorial: hairEditorialImg,
  hairCloseup: hairCloseupImg,
  nailsStudio: nailsStudioImg,
} as const;

export const STUDIO_CONTACT = {
  brandName: 'KALA & CO.',
  tagline: 'Beauty Is Your Signature.',
  phoneDisplay: '+91 22 4892 7100',
  phoneHref: 'tel:+912248927100',
  whatsappNumber: '912248927100',
  whatsappDisplay: '+91 22 4892 7100',
  email: 'concierge@kalaandco.in',
  addressLine1: '14th Road, Pali Hill, Bandra West',
  addressLine2: 'Mumbai, Maharashtra 400050, India',
  hours: [
    { days: 'Tuesday – Sunday', time: '10:00 AM – 8:30 PM' },
    { days: 'Monday', time: 'By Bridal Appointment Only' },
  ],
  instagramHandle: '@kalaandco.mumbai',
  social: {
    instagram: 'https://instagram.com/kalaandco.mumbai',
    facebook: 'https://facebook.com/kalaandco.mumbai',
    pinterest: 'https://pinterest.com/kalaandco',
    youtube: 'https://youtube.com/@kalaandco',
  },
};

export interface ServiceItem {
  name: string;
  description: string;
  duration: string;
  startingPriceInr: string;
}

export interface ServicePillar {
  id: 'hair' | 'nails' | 'facials' | 'beauty-essentials' | 'spa-wellness' | 'bridal';
  index: string;
  name: string;
  shortTitle: string;
  route: RoutePath;
  accent: 'pink' | 'mint' | 'tangerine';
  accentHex: string;
  eyebrow: string;
  headline: string;
  summary: string;
  priceIndicator: string;
  mediaVariant:
    | 'hair-main'
    | 'nails-main'
    | 'facials-main'
    | 'essentials-main'
    | 'spa-main'
    | 'bridal-main';
  services: ServiceItem[];
}

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: 'hair',
    index: '01',
    name: 'Hair',
    shortTitle: 'Hair Studio',
    route: '/services/hair',
    accent: 'pink',
    accentHex: '#FF0055',
    eyebrow: 'The Hair Transformation Studio',
    headline: 'A New Look. A New Energy.',
    summary:
      'Explore professional hair experiences that celebrate your individuality, personal style, and beauty preferences.',
    priceIndicator: 'Starting from ₹1,600',
    mediaVariant: 'hair-main',
    services: [
      {
        name: 'Haircuts & Styling',
        description:
          'Precision wet and dry cuts tailored to your face structure, natural movement, and daily styling rhythm.',
        duration: '60 mins',
        startingPriceInr: '₹1,800',
      },
      {
        name: 'Hair Colouring',
        description:
          'Rich global tones, root touch-ups, and bespoke gloss formulations designed for Indian hair undertones.',
        duration: '120 mins',
        startingPriceInr: '₹4,500',
      },
      {
        name: 'Hair Highlights',
        description:
          'Hand-painted balayage, babylights, and sunlit dimension crafted for seamless, low-maintenance grow-out.',
        duration: '150 mins',
        startingPriceInr: '₹6,200',
      },
      {
        name: 'Hair Treatments',
        description:
          'Targeted bond-building and deep conditioning rituals focused on softness, manageability, and shine.',
        duration: '60 mins',
        startingPriceInr: '₹3,200',
      },
      {
        name: 'Hair Smoothening',
        description:
          'Custom frizz-control and silk-finish smoothing tailored to humid coastal climates without flattening natural volume.',
        duration: '180 mins',
        startingPriceInr: '₹7,500',
      },
      {
        name: 'Hair Spa',
        description:
          'Restorative scalp massage paired with warm botanical masks and steam hydration for deeply relaxed hair care.',
        duration: '50 mins',
        startingPriceInr: '₹2,400',
      },
      {
        name: 'Special Occasion Hairstyling',
        description:
          'Sculpted editorial waves, sleek chignons, and contemporary festive updos built to last all evening.',
        duration: '60 mins',
        startingPriceInr: '₹2,500',
      },
    ],
  },
  {
    id: 'nails',
    index: '02',
    name: 'Nails',
    shortTitle: 'Nail Atelier',
    route: '/services/nails',
    accent: 'tangerine',
    accentHex: '#FF7700',
    eyebrow: 'The Nail Art Playground',
    headline: 'Your Style, Down to the Last Detail.',
    summary:
      'Discover nail experiences that combine creativity, precision, and personal expression.',
    priceIndicator: 'Starting from ₹950',
    mediaVariant: 'nails-main',
    services: [
      {
        name: 'Manicure',
        description:
          'Meticulous cuticle care, shaping, botanical exfoliation, and a glossy polish finish in our stone nail bar.',
        duration: '45 mins',
        startingPriceInr: '₹1,100',
      },
      {
        name: 'Pedicure',
        description:
          'Warm mineral soak, callus refinement, invigorating lower-leg massage, and clean nail finishing.',
        duration: '60 mins',
        startingPriceInr: '₹1,650',
      },
      {
        name: 'Gel Nails',
        description:
          'High-gloss, chip-resistant colour cured under precision LED lamps for effortless everyday wear.',
        duration: '60 mins',
        startingPriceInr: '₹1,800',
      },
      {
        name: 'Nail Extensions',
        description:
          'Sculpted soft-gel or builder extensions tailored in almond, square, or ballerina silhouettes.',
        duration: '105 mins',
        startingPriceInr: '₹3,400',
      },
      {
        name: 'Nail Art',
        description:
          'Fine-line minimalism, chrome glazes, foil accents, and bespoke hand-painted editorial motifs.',
        duration: '45 mins',
        startingPriceInr: '₹950',
      },
      {
        name: 'Nail Care',
        description:
          'Gentle overlay removal, keratin strengthening treatments, and nourishing cuticle oil therapy.',
        duration: '40 mins',
        startingPriceInr: '₹1,200',
      },
    ],
  },
  {
    id: 'facials',
    index: '03',
    name: 'Facials',
    shortTitle: 'Skincare Edit',
    route: '/services/facials',
    accent: 'mint',
    accentHex: '#00FFA6',
    eyebrow: 'The Skincare Edit',
    headline: 'Your Skin Deserves a Moment.',
    summary:
      'Explore facial and skincare experiences designed around individual preferences and skin-care needs.',
    priceIndicator: 'Starting from ₹2,600',
    mediaVariant: 'facials-main',
    services: [
      {
        name: 'Hydrating Facials',
        description:
          'Moisture-rich layered essences and cooling sheet masks crafted for skin that feels fresh, supple, and comfortable.',
        duration: '60 mins',
        startingPriceInr: '₹2,800',
      },
      {
        name: 'Deep Cleansing Facials',
        description:
          'Thorough gentle cleansing, warm steam, and soothing botanical clays for a clean, balanced complexion feel.',
        duration: '60 mins',
        startingPriceInr: '₹2,600',
      },
      {
        name: 'Glow Facials',
        description:
          'Gentle enzymatic polishing and luminous massage techniques designed to leave skin visibly refreshed.',
        duration: '75 mins',
        startingPriceInr: '₹3,600',
      },
      {
        name: 'Premium Facial Treatments',
        description:
          'Extended multi-step rituals combining lymphatic facial sculpting with concentrated luxury skincare ampoules.',
        duration: '90 mins',
        startingPriceInr: '₹5,400',
      },
      {
        name: 'Skin Rejuvenation Experiences',
        description:
          'Restorative relaxation facials using chilled cryo-globes and nourishing serums tailored to your routine.',
        duration: '75 mins',
        startingPriceInr: '₹4,500',
      },
      {
        name: 'Special Occasion Facials',
        description:
          'Zero-downtime pre-event prep rituals focused on smooth skin texture for effortless makeup application.',
        duration: '60 mins',
        startingPriceInr: '₹4,200',
      },
    ],
  },
  {
    id: 'beauty-essentials',
    index: '04',
    name: 'Beauty Essentials',
    shortTitle: 'Everyday Collection',
    route: '/services/beauty-essentials',
    accent: 'pink',
    accentHex: '#FF0055',
    eyebrow: 'The Everyday Beauty Collection',
    headline: 'Every Detail Makes the Difference.',
    summary:
      'Discover beauty essentials and grooming experiences that help complete your personal look.',
    priceIndicator: 'Starting from ₹350',
    mediaVariant: 'essentials-main',
    services: [
      {
        name: 'Professional Makeup',
        description:
          'Soft-glam, cocktail, editorial, and daytime makeup tailored to Indian undertones and natural skin finish.',
        duration: '75 mins',
        startingPriceInr: '₹4,800',
      },
      {
        name: 'Eyebrow Shaping',
        description:
          'Architectural brow mapping, gentle shaping, and optional brow lamination to frame your natural features.',
        duration: '30 mins',
        startingPriceInr: '₹650',
      },
      {
        name: 'Eyelash Services',
        description:
          'Natural lash lifts, tinting, and feather-light custom extensions for effortless eye definition.',
        duration: '60 mins',
        startingPriceInr: '₹2,400',
      },
      {
        name: 'Threading',
        description:
          'Clean, precise traditional cotton-thread grooming performed with soothing rosewater aftercare.',
        duration: '15 mins',
        startingPriceInr: '₹350',
      },
      {
        name: 'Waxing',
        description:
          'Hygienic single-use strip and gentle peel-off wax formulations infused with calming botanical extracts.',
        duration: '45 mins',
        startingPriceInr: '₹1,200',
      },
      {
        name: 'Beauty Grooming',
        description:
          'Polished express touch-ups, saree or dupatta draping assistance, and complete pre-event grooming.',
        duration: '45 mins',
        startingPriceInr: '₹1,500',
      },
    ],
  },
  {
    id: 'spa-wellness',
    index: '05',
    name: 'Spa & Wellness',
    shortTitle: 'Spa Sanctuary',
    route: '/services/spa-wellness',
    accent: 'mint',
    accentHex: '#00FFA6',
    eyebrow: 'The Reset Experience',
    headline: 'Slow Down. Switch Off. Feel Good.',
    summary:
      'Step away from everyday routines and discover relaxing spa and wellness experiences in a comfortable environment.',
    priceIndicator: 'Starting from ₹2,900',
    mediaVariant: 'spa-main',
    services: [
      {
        name: 'Relaxing Body Massage',
        description:
          'Slow, rhythmic full-body strokes using warm botanical oils to ease everyday tension in quiet candlelit suites.',
        duration: '60 / 90 mins',
        startingPriceInr: '₹3,400',
      },
      {
        name: 'Aromatherapy Experiences',
        description:
          'Custom-blended Indian jasmine, vetiver, sandalwood, and citrus essential oil journeys tailored to your mood.',
        duration: '75 mins',
        startingPriceInr: '₹4,200',
      },
      {
        name: 'Body Polishing',
        description:
          'Velvety full-body buffing and rich butter hydration for smooth, luminous skin ahead of celebrations.',
        duration: '75 mins',
        startingPriceInr: '₹4,600',
      },
      {
        name: 'Body Scrubs',
        description:
          'Mineral salt, coffee, or saffron-almond exfoliation followed by a warm rain-shower rinse.',
        duration: '45 mins',
        startingPriceInr: '₹2,900',
      },
      {
        name: 'Spa Rituals',
        description:
          'Unhurried two-hour sensory escapes pairing exfoliation, warm oil massage, and a tranquil scalp ritual.',
        duration: '120 mins',
        startingPriceInr: '₹6,800',
      },
      {
        name: 'Wellness Treatments',
        description:
          'Restorative back, neck, shoulder, and reflexology foot therapies designed for busy city schedules.',
        duration: '45 mins',
        startingPriceInr: '₹2,400',
      },
    ],
  },
  {
    id: 'bridal',
    index: '06',
    name: 'Bridal Makeup',
    shortTitle: 'Bridal Editorial',
    route: '/services/bridal',
    accent: 'tangerine',
    accentHex: '#FF7700',
    eyebrow: 'The Indian Bridal Editorial',
    headline: 'The Bride. The Beauty. The Moment.',
    summary:
      'Your special day deserves a beauty experience that reflects your personality, style, and wedding vision.',
    priceIndicator: 'Bespoke Consultation',
    mediaVariant: 'bridal-main',
    services: [
      {
        name: 'Bridal Makeup',
        description:
          'Timeless, luminous, photography-ready bridal beauty designed around your lehenga palette, lighting, and personal comfort.',
        duration: 'Bespoke Session',
        startingPriceInr: 'By Consultation',
      },
      {
        name: 'Engagement Makeup',
        description:
          'Fresh, modern glamour balancing soft-focus skin with expressive eyes or a statement lip.',
        duration: 'Bespoke Session',
        startingPriceInr: 'By Consultation',
      },
      {
        name: 'Reception Makeup',
        description:
          'Contemporary high-fashion evening styling built for grand lighting and effortless wear through the night.',
        duration: 'Bespoke Session',
        startingPriceInr: 'By Consultation',
      },
      {
        name: 'Pre-Wedding Makeup',
        description:
          'Haldi, Mehendi, and Sangeet looks ranging from sun-kissed minimal glow to celebratory evening colour.',
        duration: 'Bespoke Session',
        startingPriceInr: 'By Consultation',
      },
      {
        name: 'Bridal Hairstyling',
        description:
          'Fresh floral mogra buns, structured South Indian braids, or romantic modern waves with secure dupatta pinning.',
        duration: 'Bespoke Session',
        startingPriceInr: 'By Consultation',
      },
      {
        name: 'Special Occasion Makeup',
        description:
          'Coordinated beauty experiences for the bride’s family, bridesmaids, and close wedding guests.',
        duration: 'Bespoke Session',
        startingPriceInr: 'By Consultation',
      },
    ],
  },
];

export interface NailStyleLook {
  id: string;
  name: string;
  finish: string;
  paletteLabel: string;
  swatches: [string, string, string];
  note: string;
  startingPriceInr: string;
}

export const NAIL_STYLE_LOOKS: NailStyleLook[] = [
  {
    id: 'electric-french',
    name: 'Electric Micro-French',
    finish: 'High-Gloss Builder Gel',
    paletteLabel: 'Sheer Blush · Electric Pink · Bare Rose',
    swatches: ['#F8DDE4', '#FF0055', '#E5B9A8'],
    note: 'Razor-thin Electric Pink tips painted over a translucent milky almond base for crisp editorial impact.',
    startingPriceInr: '₹2,100',
  },
  {
    id: 'tangerine-glaze',
    name: 'Tangerine Chrome Glaze',
    finish: 'Mirror Pearl Powder',
    paletteLabel: 'Vibrant Tangerine · Warm Apricot · Champagne',
    swatches: ['#FF7700', '#FFB067', '#F6E7D7'],
    note: 'Sun-drenched coral-tangerine pigment topped with ultra-fine champagne chrome for luminous summer energy.',
    startingPriceInr: '₹2,400',
  },
  {
    id: 'bridal-foil',
    name: 'Kundan Gold Leaf',
    finish: 'Encapsulated Soft Gel',
    paletteLabel: 'Nude Silk · 24K Tone Foil · Soft Pearl',
    swatches: ['#E7CFC4', '#D4AF37', '#F6F7F8'],
    note: 'Delicate hand-placed gold foil floating over sheer champagne gel—crafted to complement Indian bridal jewellery.',
    startingPriceInr: '₹2,800',
  },
  {
    id: 'mint-linework',
    name: 'Negative Space Mint',
    finish: 'Satin Matte & Gloss Contrast',
    paletteLabel: 'Bare Nail · Neon Mint · Deep Navy',
    swatches: ['#F6F7F8', '#00FFA6', '#011627'],
    note: 'Graphic fine-line waves in Neon Mint and Midnight Navy set against a clean bare-nail studio canvas.',
    startingPriceInr: '₹2,250',
  },
];

export interface LookbookItem {
  id: string;
  title: string;
  category:
    | 'Hair Transformations'
    | 'Nail Artistry'
    | 'Skincare'
    | 'Beauty Essentials'
    | 'Spa Experiences'
    | 'Bridal Makeup';
  caption: string;
  aspect: 'tall' | 'square' | 'wide';
  mediaVariant:
    | 'hero-cover'
    | 'hair-main'
    | 'hair-closeup'
    | 'nails-main'
    | 'facials-main'
    | 'essentials-main'
    | 'spa-main'
    | 'bridal-main'
    | 'studio-main';
}

export const LOOKBOOK_ITEMS: LookbookItem[] = [
  {
    id: 'lb-1',
    title: 'Midnight Silk Blowout & Berry Lip',
    category: 'Beauty Essentials',
    caption: 'High-contrast evening beauty styling paired with dimensional dark-hair movement.',
    aspect: 'tall',
    mediaVariant: 'hero-cover',
  },
  {
    id: 'lb-2',
    title: 'Espresso & Warm Caramel Balayage',
    category: 'Hair Transformations',
    caption: 'Hand-painted sunlit caramel ribbons crafted specifically for dark Indian hair.',
    aspect: 'tall',
    mediaVariant: 'hair-main',
  },
  {
    id: 'lb-3',
    title: 'Coral Tangerine & Blush Gel Artistry',
    category: 'Nail Artistry',
    caption: 'Sculpted almond nails finished at our travertine stone manicure bar.',
    aspect: 'square',
    mediaVariant: 'nails-main',
  },
  {
    id: 'lb-4',
    title: 'Silk Wave Gloss Texture',
    category: 'Hair Transformations',
    caption: 'Post-hair-spa shine and precision layered wave movement under editorial studio light.',
    aspect: 'wide',
    mediaVariant: 'hair-closeup',
  },
  {
    id: 'lb-5',
    title: 'Contemporary Indian Bridal Editorial',
    category: 'Bridal Makeup',
    caption: 'Luminous skin finish, soft bronze eye definition, and contemporary bridal hair styling.',
    aspect: 'tall',
    mediaVariant: 'bridal-main',
  },
  {
    id: 'lb-6',
    title: 'Dewy Botanical Skincare Prep',
    category: 'Skincare',
    caption: 'Layered hydrating facial care designed around calm, comfortable bare-skin radiance.',
    aspect: 'square',
    mediaVariant: 'facials-main',
  },
  {
    id: 'lb-7',
    title: 'Candlelit Evening Sanctuary',
    category: 'Spa Experiences',
    caption: 'Warm aromatherapy oils, basalt stone calm, and unhurried restorative spa rituals.',
    aspect: 'wide',
    mediaVariant: 'spa-main',
  },
  {
    id: 'lb-8',
    title: 'Precision Makeup & Brow Craft',
    category: 'Beauty Essentials',
    caption: 'Curated velvet pigments, precision brow sculpting, and clean beauty tools.',
    aspect: 'square',
    mediaVariant: 'essentials-main',
  },
];

export interface StudioHotspot {
  id: string;
  label: string;
  shortCode: string;
  xPercent: number;
  yPercent: number;
  title: string;
  description: string;
  highlight: string;
  mediaVariant:
    | 'studio-main'
    | 'hair-main'
    | 'nails-main'
    | 'facials-main'
    | 'spa-main'
    | 'bridal-main';
}

export const STUDIO_HOTSPOTS: StudioHotspot[] = [
  {
    id: 'reception',
    label: 'Salon Reception',
    shortCode: '01',
    xPercent: 18,
    yPercent: 56,
    title: 'The Welcome & Consultation Lounge',
    description:
      'Every visit begins over chilled hibiscus or spiced kahwa tea at our curved travertine reception lounge, where specialists listen to your preferences before a single brush touches your hair or skin.',
    highlight: 'Personalised welcome & one-on-one consultations',
    mediaVariant: 'studio-main',
  },
  {
    id: 'hair-floor',
    label: 'Hair Styling Stations',
    shortCode: '02',
    xPercent: 38,
    yPercent: 38,
    title: 'The Daylight Hair Lab',
    description:
      'Floor-to-ceiling colour-true daylight mirrors, ergonomic midnight-navy styling chairs, and a dedicated custom colour mixing bar built for precision cutting and dimensional balayage.',
    highlight: 'Colour-calibrated mirrors & bespoke mixing bar',
    mediaVariant: 'hair-main',
  },
  {
    id: 'nail-bar',
    label: 'Nail Treatment Area',
    shortCode: '03',
    xPercent: 56,
    yPercent: 64,
    title: 'The Stone Nail Atelier',
    description:
      'A sunlit travertine manicure counter and plush pedicure lounge stocked with curated gel collections, sterile stainless instruments, and hand-painted nail art workstations.',
    highlight: 'Hygienic single-client tool kits & sunlit stone bar',
    mediaVariant: 'nails-main',
  },
  {
    id: 'facial-room',
    label: 'Facial Treatment Rooms',
    shortCode: '04',
    xPercent: 71,
    yPercent: 34,
    title: 'Private Skincare Suites',
    description:
      'Sound-insulated private suites dressed in crisp organic cotton linens, calibrated warm lighting, and tranquil acoustics designed for focused facial care.',
    highlight: 'Private acoustic rooms for calm skincare sessions',
    mediaVariant: 'facials-main',
  },
  {
    id: 'spa-suite',
    label: 'Spa Interiors',
    shortCode: '05',
    xPercent: 84,
    yPercent: 58,
    title: 'The Midnight Reset Sanctuary',
    description:
      'Dimly lit basalt and teak spa rooms infused with Indian vetiver and jasmine botanicals, complete with private rain showers and quiet post-ritual relaxation seating.',
    highlight: 'Candlelit suites with private en-suite rain showers',
    mediaVariant: 'spa-main',
  },
  {
    id: 'bridal-suite',
    label: 'Bridal Preparation Suite',
    shortCode: '06',
    xPercent: 48,
    yPercent: 22,
    title: 'The Private Bridal Atelier',
    description:
      'A secluded studio wing featuring studio-grade daylight and evening lighting modes, full-length dressing mirrors, garment steaming, and comfortable seating for family and photographers.',
    highlight: 'Private dressing suite with dual-temperature bridal lighting',
    mediaVariant: 'bridal-main',
  },
];

export interface TeamSpecialty {
  id: string;
  roleTitle: string;
  discipline: string;
  studioApproach: string;
  focusAreas: string[];
  accent: 'pink' | 'mint' | 'tangerine';
}

export const TEAM_SPECIALTIES: TeamSpecialty[] = [
  {
    id: 'hair-direction',
    roleTitle: 'Hair Design & Colour Team',
    discipline: 'Precision Cuts · Dimensional Colour · Hair Spa',
    studioApproach:
      'Our stylists work with the natural density, curl pattern, and climate realities of Indian hair—prioritising movement and long-term hair health over rigid formulas.',
    focusAreas: ['Face-framing haircuts', 'Custom undertone balayage', 'Restorative scalp care'],
    accent: 'pink',
  },
  {
    id: 'bridal-makeup',
    roleTitle: 'Bridal & Editorial Makeup Artists',
    discipline: 'Bridal Beauty · Pre-Wedding · Occasion Glam',
    studioApproach:
      'Every bridal and occasion look begins with listening closely to your outfit textures, lighting setting, and personal comfort so you look unmistakably like yourself.',
    focusAreas: ['Skin-like complexion work', 'Contemporary & classic bridal looks', 'Secure floral hairstyling'],
    accent: 'tangerine',
  },
  {
    id: 'skin-spa',
    roleTitle: 'Skincare & Spa Therapists',
    discipline: 'Bespoke Facials · Aromatherapy · Body Rituals',
    studioApproach:
      'Calm, unhurried care shapes every suite session—from gentle cleansing rituals to soothing aromatherapy massages that give you genuine breathing room.',
    focusAreas: ['Tailored facial rituals', 'Aromatherapy body work', 'Hygienic beauty grooming'],
    accent: 'mint',
  },
  {
    id: 'nail-artists',
    roleTitle: 'Nail Artistry Specialists',
    discipline: 'Structured Gel · Nail Extensions · Bespoke Art',
    studioApproach:
      'Combining crisp sanitation standards with contemporary fashion colour direction, our nail specialists treat every manicure as wearable modern design.',
    focusAreas: ['Cuticle-first nail health', 'Fine-line & chrome art', 'Bridal nail detailing'],
    accent: 'pink',
  },
];

export interface JournalArticle {
  slug: string;
  category:
    | 'Hair Care & Trends'
    | 'Nail Inspiration'
    | 'Skincare Advice'
    | 'Bridal Inspiration';
  title: string;
  excerpt: string;
  readTime: string;
  publishedLabel: string;
  accent: 'pink' | 'mint' | 'tangerine';
  mediaVariant: 'hair-closeup' | 'nails-main' | 'facials-main' | 'bridal-main';
  bodyParagraphs: string[];
  keyTakeaways: string[];
}

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: 'dimensional-hair-colour-indian-hair',
    category: 'Hair Care & Trends',
    title: 'Choosing Dimensional Hair Colour That Flatters Warm Indian Undertones',
    excerpt:
      'How caramel, espresso, and soft roasted-almond ribbons create luminous movement without brassiness in humid weather.',
    readTime: '4 min read',
    publishedLabel: 'Beauty Notes · Issue 04',
    accent: 'pink',
    mediaVariant: 'hair-closeup',
    bodyParagraphs: [
      'Great hair colour never competes with your complexion—it acts like soft editorial lighting around the face. For naturally deep brown and black Indian hair, jumping straight to icy tones often demands heavy lifting that compromises softness.',
      'Instead, our colour studio focuses on tailored undertone placement: melted espresso roots transitioning into toasted hazelnut, warm cinnamon, or honey-caramel ribbons that catch natural daylight effortlessly.',
      'Between studio visits, protecting coloured hair comes down to three calm habits: lukewarm water rinses, sulphate-free gentle cleansers, and a monthly hydrating hair spa to replenish moisture.',
    ],
    keyTakeaways: [
      'Match highlight warmth to your skin’s natural golden, olive, or neutral undertone.',
      'Ask for a melted root shadow if you prefer graceful, low-maintenance grow-out.',
      'Pair colour sessions with bond-supporting conditioning treatments to keep shine vibrant.',
    ],
  },
  {
    slug: 'modern-bridal-beauty-timeline',
    category: 'Bridal Inspiration',
    title: 'Planning Your Indian Bridal Beauty Timeline Without the Last-Minute Rush',
    excerpt:
      'A calm, month-by-month studio guide to harmonising skincare prep, hair colour trials, nail design, and wedding-day styling.',
    readTime: '5 min read',
    publishedLabel: 'Bridal Edit · Issue 04',
    accent: 'tangerine',
    mediaVariant: 'bridal-main',
    bodyParagraphs: [
      'Wedding weeks move fast between Haldi mornings, Sangeet nights, and family portraits. The secret to serene bridal beauty is locking in your consultation early so nothing feels rushed or experimental in the final week.',
      'Three months prior is ideal for starting consistent hydrating facials and discussing hair trims or subtle dimensional gloss. Two weeks before celebrations, keep your skincare strictly familiar and soothing.',
      'In the final 48 hours, focus purely on finishing touches: sculpted bridal nails, eyebrow grooming, and a calm body-polishing or aromatherapy reset so you walk into your celebration rested.',
    ],
    keyTakeaways: [
      'Book your bridal makeup and hair consultation once your primary outfits and jewellery are selected.',
      'Avoid trying unfamiliar active skincare steps right before wedding events.',
      'Coordinate your nail finish across Haldi, Mehendi, and Wedding silhouettes using sheer pearl or gold-foil accents.',
    ],
  },
  {
    slug: 'minimalist-nail-art-palettes',
    category: 'Nail Inspiration',
    title: 'From Micro-French Tips to Chrome Glazes: Nail Details Worth Wearing',
    excerpt:
      'Why clean cuticle prep, sculpted almond silhouettes, and bold pops of pink or tangerine define modern nail style.',
    readTime: '3 min read',
    publishedLabel: 'Atelier Guide · Issue 03',
    accent: 'tangerine',
    mediaVariant: 'nails-main',
    bodyParagraphs: [
      'Modern nail artistry has moved away from heavy embellishments toward crisp, architectural finishes. A sheer blush builder base paired with a razor-thin Electric Pink or Tangerine tip looks polished in both boardrooms and evening celebrations.',
      'Longevity starts long before colour is applied. Thorough dry cuticle refinement, balanced apex shaping, and nourishing cuticle oil keep extensions and gel manicures looking crisp for weeks.',
    ],
    keyTakeaways: [
      'Choose sheer neutral bases when you want artistic colour tips to stay effortless as nails grow.',
      'Daily cuticle oil keeps gel polish flexible and prevents edge lifting.',
      'Always opt for gentle salon soak-off removal to protect your natural nail plate.',
    ],
  },
  {
    slug: 'calm-skincare-before-events',
    category: 'Skincare Advice',
    title: 'Pre-Event Skincare: Why Hydration Beats Aggressive Prep Every Time',
    excerpt:
      'Building a calm, dewy skin canvas ahead of festive evenings and milestone celebrations.',
    readTime: '4 min read',
    publishedLabel: 'Skincare Edit · Issue 03',
    accent: 'mint',
    mediaVariant: 'facials-main',
    bodyParagraphs: [
      'Makeup sits most effortlessly on calm, comfortably hydrated skin. Ahead of an important celebration, resist the urge to layer multiple harsh exfoliants in search of an overnight shift.',
      'A gentle hydrating or glow facial scheduled three to five days before your event focuses on thorough cleansing, soothing masks, and rhythmic facial massage—helping skin feel supple, smooth, and naturally refreshed.',
    ],
    keyTakeaways: [
      'Schedule hydrating facials 3 to 5 days ahead of big celebrations.',
      'Prioritise barrier comfort, gentle cleansing, and broad-spectrum sun protection daily.',
      'Share your current skincare routine during consultation so your therapist can tailor each step.',
    ],
  },
];

export interface GuestExperienceStory {
  id: string;
  serviceCategory: string;
  headline: string;
  reflection: string;
  experienceNote: string;
  mediaVariant: 'hero-cover' | 'hair-main' | 'nails-main' | 'bridal-main';
}

export const GUEST_STORIES: GuestExperienceStory[] = [
  {
    id: 'story-1',
    serviceCategory: 'Hair Transformation Experience',
    headline: 'Consultation before scissors.',
    reflection:
      'Every hair appointment starts with an unhurried colour and texture conversation—aligning cut structure and dimensional tones with how you actually style your hair day to day.',
    experienceNote: 'Haircut, Balayage & Hair Spa · Bandra West Studio',
    mediaVariant: 'hair-main',
  },
  {
    id: 'story-2',
    serviceCategory: 'Indian Bridal Studio Journey',
    headline: 'Luminous bridal beauty that still feels like you.',
    reflection:
      'From pre-wedding Mehendi softness to luminous ceremony glam and secure dupatta draping, our private bridal atelier gives brides and families calm space to savour the morning.',
    experienceNote: 'Private Bridal Atelier · Bespoke Wedding Styling',
    mediaVariant: 'bridal-main',
  },
  {
    id: 'story-3',
    serviceCategory: 'Nail Atelier & Everyday Essentials',
    headline: 'Precision in the smallest details.',
    reflection:
      'Whether it is a 45-minute sculptural gel manicure, clean brow mapping, or complete evening makeup, our beauty bar treats everyday rituals with editorial care.',
    experienceNote: 'Nail Bar & Beauty Essentials · Travertine Studio Floor',
    mediaVariant: 'nails-main',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'How do I book an appointment at KALA & CO.?',
    answer:
      'You can submit an appointment enquiry directly through our online booking form, call our concierge desk at +91 22 4892 7100, or message us via WhatsApp. Our team confirms your preferred slot and specialist promptly.',
  },
  {
    question: 'Are service prices listed in Indian Rupees (₹)?',
    answer:
      'Yes. All salon, nail, facial, beauty essentials, and spa services are priced transparently in Indian Rupees (₹), with exact pricing confirmed during consultation based on hair length, custom art detail, or treatment duration.',
  },
  {
    question: 'How does Bridal Makeup enquiry and consultation work?',
    answer:
      'Every Indian wedding schedule is unique. Submit your wedding dates, event types (Haldi, Mehendi, Sangeet, Wedding, Reception), and preferred services through our Bridal Enquiry form. Our bridal coordinator arranges a private consultation to tailor a bespoke plan for you.',
  },
  {
    question: 'Can I combine multiple services in a single visit?',
    answer:
      'Absolutely. Many guests pair a hair spa or blowout with a manicure, eyebrow shaping, or a hydrating facial. Mention all desired services in your booking enquiry so we can coordinate a seamless timeline.',
  },
  {
    question: 'What hygiene standards does the studio follow?',
    answer:
      'Every manicure, pedicure, and grooming station uses sterilised stainless-steel implements, single-use disposables where required, and freshly laundered linens for each guest.',
  },
  {
    question: 'Where is KALA & CO. located and is parking available?',
    answer:
      'Our flagship studio is located on 14th Road, Pali Hill, Bandra West, Mumbai. Valet assistance is available at the studio entrance during all operating hours.',
  },
];
