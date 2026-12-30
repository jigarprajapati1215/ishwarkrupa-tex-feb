export const BRAND = {
  name: 'Ishwarkrupa Tex Feb',
  shortName: 'Ishwarkrupa',
  tagline: 'Quality • Trust • Together',
  specialty: 'Manufacturing Of Fancy Fabric',
  address: 'K-1, First Floor, Road No. 5, Diamond Park, Sachin, Surat - 394201, Gujarat, India',
  phones: ['+91 99981 33119', '+91 99096 07508'],
  waNumbers: ['919998133119', '919909607508'],
  gst: '24AALFI5070P1ZW',
  badge: '/brand/ik-badge.png',
  card: '/brand/ishwarkrupa-card.png',
} as const;

export function whatsappUrl(message: string, number: string = BRAND.waNumbers[0]): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export const TICKER_ITEMS = [
  'MANUFACTURING OF FANCY FABRIC',
  'PURE ZARI',
  'BRIDAL SILKS',
  'FESTIVE DRAPES',
  'SURAT TEXTILE HERITAGE',
  'QUALITY',
  'TRUST',
  'TOGETHER',
];

export interface Mood {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  note: string;
  lookIndex: number;
}

export const MOODS: Mood[] = [
  {
    id: 'wedding-guest',
    title: 'Wedding Guest',
    subtitle: 'Ivory organza & whisper-light zari',
    image: '/images/mood-wedding-guest.jpg',
    note: 'Grace that arrives before you do.',
    lookIndex: 1,
  },
  {
    id: 'temple-silk',
    title: 'Temple Silk',
    subtitle: 'Crimson Kanjeevaram & temple borders',
    image: '/images/mood-temple-silk.jpg',
    note: 'Devotion woven into every border.',
    lookIndex: 0,
  },
  {
    id: 'bridal-gold',
    title: 'Bridal Gold',
    subtitle: 'Heirloom zari & hand-finished pallu',
    image: '/images/mood-bridal-gold.jpg',
    note: 'For the moment that becomes memory.',
    lookIndex: 1,
  },
  {
    id: 'royal-red',
    title: 'Royal Red',
    subtitle: 'Deep maroon silk & antique gold',
    image: '/images/mood-royal-red.jpg',
    note: 'A regal hush in royal crimson.',
    lookIndex: 0,
  },
  {
    id: 'festive',
    title: 'Festive',
    subtitle: 'Peacock hues & luminous motifs',
    image: '/images/mood-festive.jpg',
    note: 'Celebration, draped with intention.',
    lookIndex: 3,
  },
  {
    id: 'heritage',
    title: 'Heritage',
    subtitle: 'Handwoven Banarasi brocade',
    image: '/images/mood-heritage.jpg',
    note: 'Passed down, never out of time.',
    lookIndex: 5,
  },
];

export interface Look {
  id: string;
  code: string;
  name: string;
  fabric: string;
  image: string;
  colour: string;
  weave: string;
  border: string;
  pallu: string;
  drape: string;
  note: string;
  price: string;
}

export const LOOKS: Look[] = [
  {
    id: 'rani-padma',
    code: 'ITF / 01',
    name: 'Rani Padma',
    fabric: 'Royal Maroon Pure Zari Silk',
    image: '/images/look-1.png',
    colour: 'Deep Royal Maroon & Antique Gold',
    weave: 'Handloom pure mulberry silk with real zari butis',
    border: 'Wide woven gold zari border with floral jaal',
    pallu: 'Rich brocade pallu with traditional paisley motifs',
    drape: 'Classic Nivi drape, 6.3 m with unstitched blouse',
    note: 'A house signature — the maroon that defines our atelier.',
    price: 'Wholesale & bulk inquiry',
  },
  {
    id: 'ivory-aura',
    code: 'ITF / 02',
    name: 'Ivory Aura',
    fabric: 'Pure Organza & Fine Zari',
    image: '/images/look-2.png',
    colour: 'Warm Ivory & Champagne Gold',
    weave: 'Feather-light pure silk organza, hand-finished',
    border: 'Delicate 2-inch antique gold zari edging',
    pallu: 'Sheer organza pallu with scattered gold floral sprigs',
    drape: 'Contemporary light drape, 6.3 m with blouse piece',
    note: 'Quiet luminosity for daytime ceremonies.',
    price: 'Wholesale & bulk inquiry',
  },
  {
    id: 'emerald-mahal',
    code: 'ITF / 03',
    name: 'Emerald Mahal',
    fabric: 'Banarasi Katan Silk Brocade',
    image: '/images/look-3.png',
    colour: 'Emerald Green & Antique Gold',
    weave: 'Traditional Banarasi kadwa brocade on pure katan silk',
    border: 'Double gold zari border with vine motif',
    pallu: 'Dense floral shikargah pallu in tested zari',
    drape: 'Classic Nivi drape, 6.3 m with unstitched blouse',
    note: 'A jewel-toned heirloom with unmistakable weight.',
    price: 'Wholesale & bulk inquiry',
  },
  {
    id: 'koorai-peacock',
    code: 'ITF / 04',
    name: 'Koorai Peacock',
    fabric: 'Koorai Check Silk',
    image: '/images/look-4.png',
    colour: 'Peacock Teal & Gold Checks',
    weave: 'South Indian handwoven checked silk with zari grid',
    border: 'Contrasting maroon & gold temple border',
    pallu: 'Striped zari pallu with traditional koorai weave',
    drape: 'Heritage drape, 6.3 m with blouse piece',
    note: 'Structured checks, softened by luminous silk.',
    price: 'Wholesale & bulk inquiry',
  },
  {
    id: 'sunset-zari',
    code: 'ITF / 05',
    name: 'Sunset Zari',
    fabric: 'Kanjeevaram Silk',
    image: '/images/look-5.png',
    colour: 'Burnt Orange & Deep Gold',
    weave: 'Pure mulberry Kanjeevaram silk, interlocked zari',
    border: 'Broad korvai gold border with rudraksha motif',
    pallu: 'Woven temple gopuram pallu in antique gold',
    drape: 'Traditional drape, 6.3 m with contrasting blouse',
    note: 'The warmth of dusk, held in a single fold.',
    price: 'Wholesale & bulk inquiry',
  },
  {
    id: 'murshidabad-noor',
    code: 'ITF / 06',
    name: 'Murshidabad Noor',
    fabric: 'Murshidabad Silk Brocade',
    image: '/images/look-6.png',
    colour: 'Deep Wine Plum & Gold',
    weave: 'Fine Murshidabad silk with intricate floral jacquard',
    border: 'Antique gold floral creeper border',
    pallu: 'Ornate bel-wala brocade pallu with tassel finish',
    drape: 'Fluid festive drape, 6.3 m with blouse piece',
    note: 'Eastern elegance, finished in Surat.',
    price: 'Wholesale & bulk inquiry',
  },
];

export interface SilkPoster {
  id: string;
  title: string;
  subtitle: string;
  label: string;
  price: string;
  cutout: string;
  bg: string;
  accent: string;
  ink: string;
  fabric: string;
  detail: string;
}

export const SILK_POSTERS: SilkPoster[] = [
  {
    id: 'palace-check',
    title: 'PALACE CHECK',
    subtitle: 'Handwoven zari checks',
    label: 'WHOLESALE / INQUIRY',
    price: 'From ₹ 1,850 / pc',
    cutout: '/images/look-4.png',
    bg: 'linear-gradient(155deg, #7C1024 0%, #430711 58%, #2A040A 100%)',
    accent: '#E8CF85',
    ink: '#FAF6F0',
    fabric: 'Koorai Silk · Pure Zari Checks',
    detail: 'Crisp palace checks woven in tested gold zari over deep maroon mulberry silk. A house favourite for boutique buyers.',
  },
  {
    id: 'bengal-garden',
    title: 'BENGAL GARDEN',
    subtitle: 'Floral brocade silk',
    label: 'WHOLESALE / INQUIRY',
    price: 'From ₹ 2,150 / pc',
    cutout: '/images/look-6.png',
    bg: 'linear-gradient(155deg, #1E5B4C 0%, #0F332D 60%, #0A211E 100%)',
    accent: '#F0D58A',
    ink: '#FAF6F0',
    fabric: 'Murshidabad Silk · Floral Jacquard',
    detail: 'Blooming floral bels in antique zari across a deep forest ground, inspired by the gardens of Murshidabad.',
  },
  {
    id: 'kanchi-rani',
    title: 'KANCHI RANI',
    subtitle: 'Temple border silk',
    label: 'SAMPLE AVAILABLE',
    price: 'Sample ₹ 2,400',
    cutout: '/images/look-5.png',
    bg: 'linear-gradient(155deg, #B85A1E 0%, #7A2B10 58%, #431309 100%)',
    accent: '#F5DE9A',
    ink: '#FAF6F0',
    fabric: 'Kanjeevaram Silk · Korvai Border',
    detail: 'A regal korvai-woven temple border in warm sunset tones, crafted for bridal trousseaus and festive gifting.',
  },
  {
    id: 'benares-gold',
    title: 'BENARES GOLD',
    subtitle: 'Kadwa brocade zari',
    label: 'WHOLESALE / INQUIRY',
    price: 'From ₹ 2,950 / pc',
    cutout: '/images/look-2.png',
    bg: 'linear-gradient(155deg, #C69A3B 0%, #8A6320 55%, #4E3510 100%)',
    accent: '#FFF0C2',
    ink: '#1A1206',
    fabric: 'Banarasi Katan Silk · Real Zari',
    detail: 'Ivory and champagne katan silk enriched with handwoven kadwa floral brocade and a luminous gold pallu.',
  },
  {
    id: 'koorai-check',
    title: 'KOORAI CHECK',
    subtitle: 'Heritage grid weave',
    label: 'WHOLESALE / INQUIRY',
    price: 'From ₹ 1,690 / pc',
    cutout: '/images/look-4.png',
    bg: 'linear-gradient(155deg, #0E6470 0%, #0A3D4A 58%, #06252E 100%)',
    accent: '#F2D47E',
    ink: '#FAF6F0',
    fabric: 'Pure Silk · Traditional Koorai Weave',
    detail: 'Peacock teal and gold checks with a contrast temple border — a timeless South Indian weave for every season.',
  },
  {
    id: 'murshidabad-maroon',
    title: 'MURSHIDABAD MAROON',
    subtitle: 'Royal zari brocade',
    label: 'SAMPLE AVAILABLE',
    price: 'Sample ₹ 2,200',
    cutout: '/images/look-1.png',
    bg: 'linear-gradient(155deg, #6A0D1B 0%, #470811 58%, #26040A 100%)',
    accent: '#E8CF85',
    ink: '#FAF6F0',
    fabric: 'Murshidabad Silk · Antique Zari',
    detail: 'Our signature royal maroon, finished with an opulent gold floral pallu and hand-knotted tassels.',
  },
  {
    id: 'monsoon-teal',
    title: 'MONSOON TEAL',
    subtitle: 'Rain-washed silk',
    label: 'WHOLESALE / INQUIRY',
    price: 'From ₹ 1,990 / pc',
    cutout: '/images/look-3.png',
    bg: 'linear-gradient(155deg, #125E5B 0%, #0B3B3C 58%, #072325 100%)',
    accent: '#E9CE7C',
    ink: '#FAF6F0',
    fabric: 'Fancy Silk · Woven Gold Motifs',
    detail: 'Deep monsoon teal silk scattered with fine gold butis — luminous in evening light, effortless in drape.',
  },
  {
    id: 'sunset-zari',
    title: 'SUNSET ZARI',
    subtitle: 'Festive gold weave',
    label: 'WHOLESALE / INQUIRY',
    price: 'From ₹ 2,350 / pc',
    cutout: '/images/look-5.png',
    bg: 'linear-gradient(155deg, #C2542A 0%, #8A2B1B 55%, #4A1210 100%)',
    accent: '#F7DF95',
    ink: '#FAF6F0',
    fabric: 'Kanjeevaram Silk · Festive Zari',
    detail: 'Burnt orange and antique gold woven in a warm festive gradient, made to glow through every celebration.',
  },
];

export interface RackSaree {
  id: string;
  name: string;
  fabric: string;
  image: string;
  tone: string;
  note: string;
}

export const RACK_SAREES: RackSaree[] = [
  {
    id: 'rajwada-maroon',
    name: 'Rajwada Maroon',
    fabric: 'Pure Zari Silk · Royal Maroon',
    image: '/images/rack-maroon.jpg',
    tone: '#6A0D1B',
    note: 'Deep maroon silk with a grand antique gold brocade pallu.',
  },
  {
    id: 'kanchi-swaran',
    name: 'Kanchi Swaran',
    fabric: 'Kanjeevaram Silk · Ivory & Gold',
    image: '/images/rack-gold.jpg',
    tone: '#B8913A',
    note: 'Warm ivory and gold woven for ceremonies and heirlooms.',
  },
  {
    id: 'monsoon-check',
    name: 'Monsoon Check',
    fabric: 'Koorai Silk · Peacock Teal',
    image: '/images/rack-teal.jpg',
    tone: '#0E5A62',
    note: 'Checked teal silk with a fine gold zari grid and border.',
  },
  {
    id: 'banaras-utsav',
    name: 'Banaras Utsav',
    fabric: 'Banarasi Brocade · Crimson & Mustard',
    image: '/images/rack-crimson.jpg',
    tone: '#8B1E24',
    note: 'Festive crimson and mustard with ornate kadwa motifs.',
  },
  {
    id: 'murshidabad-noor-rack',
    name: 'Murshidabad Noor',
    fabric: 'Murshidabad Silk · Wine Plum',
    image: '/images/rack-wine.jpg',
    tone: '#571C33',
    note: 'Plum floral brocade finished with a delicate gold creeper.',
  },
  {
    id: 'sunset-zari-rack',
    name: 'Sunset Zari',
    fabric: 'Fancy Silk · Burnt Orange',
    image: '/images/rack-orange.jpg',
    tone: '#B85226',
    note: 'Sunset warmth with a richly woven zari pallu.',
  },
];
