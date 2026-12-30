import type { MenuCategoryId, MenuItem, ProteinAddon, SpicePreference } from '../types';

export const BRAND_CONFIG = {
  name: "OG's Kitchen",
  tagline: 'The Aroma Calls.',
  pidginTagline: 'Oya, take am!',
  fufuTagline: 'Beta Egusi wey touch ground.',
  audienceLabel: "EKSU's Pepper Soup Plug",
  location: 'Opposite Sunshine Pizza',
  phoneDisplay: '+234 903 645 1470',
  phoneLocal: '0903 645 1470',
  whatsappNumber: '2349036451470',
  openingStatus: 'Open Daily · Delivery Anytime',
  prepSubline: '40–45 min fresh prep per order',
  prepTimeMin: 40,
  prepTimeMax: 45,
  takeawayPackFee: 200, // Verified from receipt flyer
  isDemoPricing: true, // Flip to false once final menu prices are confirmed
};

export const MARQUEE_ITEMS = [
  'CATFISH PEPPER SOUP',
  '40–45 MIN FRESH PREP',
  'OYA, TAKE AM!',
  'BETA EGUSI WEY TOUCH GROUND',
  'DELIVERY ANYTIME',
  'DSTV & PS4 LOUNGE',
];

export const MENU_CATEGORIES: { id: MenuCategoryId; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'pepper-soup', label: 'Pepper Soup' },
  { id: 'swallows', label: 'Swallows & Soups' },
  { id: 'rice', label: 'Rice & Daily Plates' },
  { id: 'grills', label: 'Grills & Sides' },
];

export const SPICE_PREFERENCES: SpicePreference[] = ['Mild', 'Classic', 'Extra Hot'];

export const PROTEIN_ADDONS: ProteinAddon[] = [
  { id: 'ponmo', label: 'Ponmo', price: 300 },
  { id: 'extra-fufu', label: 'Extra Fufu Wrap', price: 250 },
  { id: 'beef', label: 'Beef', price: 500 },
  { id: 'chicken', label: 'Chicken', price: 1200 },
  { id: 'turkey', label: 'Turkey', price: 1800 },
];

/**
 * Local brand logo & editorial section images under /public/images/
 */
export const BRAND_MEDIA = {
  logoRed: '/images/og-logo-red.png',
  logoWhite: '/images/og-logo-white.png',
  heroCatfish: '/images/hero-catfish-peppersoup.jpg',
  fufuCombo: '/images/fufu-egusi-combo.jpg',
  loungeMain: '/images/bbq.jpg',
  loungeSecondaryLeft: '/images/goat-meat-peppersoup.jpg',
  loungeSecondaryRight: '/images/asun-peppersoup.jpg',
};

/**
 * Exact 19-item menu — every dish maps 1-to-1 to its own local filename under /images/.
 */
export const MENU_ITEMS: MenuItem[] = [
  // === PEPPER SOUP (6) ===
  {
    id: 'catfish-pepper-soup',
    name: 'Catfish Pepper Soup',
    category: 'pepper-soup',
    description:
      'Fresh cut catfish steaks and chunks simmered in steaming amber-red broth with scent leaves, uziza, and boiled yam.',
    price: 5500,
    spiceLevel: 3,
    image: '/images/hero-catfish-peppersoup.jpg',
    initials: 'CP',
    objectPosition: 'object-center',
    tag: 'Signature Catch',
  },
  {
    id: 'turkey-pepper-soup',
    name: 'Turkey Pepper Soup',
    category: 'pepper-soup',
    description:
      'Seasoned bone-in turkey wing and drumstick cuts in aromatic golden herbal pepper broth.',
    price: 4000,
    spiceLevel: 2,
    image: '/images/turkey-peppersoup.jpg',
    initials: 'TP',
    objectPosition: 'object-center',
  },
  {
    id: 'chicken-pepper-soup',
    name: 'Chicken Pepper Soup',
    category: 'pepper-soup',
    description:
      'Juicy local bone-in chicken cooked slowly in fragrant spiced broth with scent leaves.',
    price: 3500,
    spiceLevel: 2,
    image: '/images/chicken-peppersoup.jpg',
    initials: 'CK',
    objectPosition: 'object-center',
  },
  {
    id: 'beef-pepper-soup',
    name: 'Beef Pepper Soup',
    category: 'pepper-soup',
    description:
      'Tender chunky cuts of beef simmered hot with crushed scotch bonnet and fresh herbs.',
    price: 2800,
    spiceLevel: 2,
    image: '/images/beef-peppersoup.jpg',
    initials: 'BP',
    objectPosition: 'object-center',
  },
  {
    id: 'goat-meat-pepper-soup',
    name: 'Goat Meat Pepper Soup',
    category: 'pepper-soup',
    description:
      'Classic bone-in goat meat steeped deep in rich uziza, ehuru, and spicy pepper broth.',
    price: 3500,
    spiceLevel: 3,
    image: '/images/goat-meat-peppersoup.jpg',
    initials: 'GM',
    objectPosition: 'object-center',
    tag: 'Crowd Favorite',
  },
  {
    id: 'asun-pepper-soup',
    name: 'Asun Pepper Soup',
    category: 'pepper-soup',
    description:
      'Smoky charred goat meat bites brought to life in a bold, fiery house pepper soup.',
    price: 4200,
    spiceLevel: 3,
    image: '/images/asun-peppersoup.jpg',
    initials: 'AP',
    objectPosition: 'object-center',
  },

  // === SWALLOWS & SOUPS (4) ===
  {
    id: 'fufu-egusi',
    name: 'Fufu & Egusi',
    category: 'swallows',
    description:
      'Two smooth wraps of fresh fufu paired with thick, leafy egusi soup and tender ponmo.',
    price: 800, // Base ₦500 + Ponmo ₦300 (+ ₦200 Takeaway Pack = ₦1,000 Combo)
    spiceLevel: 1,
    image: '/images/fufu-egusi-combo.jpg',
    initials: 'FE',
    objectPosition: 'object-center',
    tag: '₦1,000 Combo',
    isFeaturedCombo: true,
    comboBreakdown: {
      itemLabel: 'Fufu & Egusi Combo (2 Fufu)',
      itemPrice: 500,
      proteinLabel: 'Protein: Ponmo',
      proteinPrice: 300,
    },
  },
  {
    id: 'semo-egusi',
    name: 'Semo & Egusi',
    category: 'swallows',
    description:
      'Velvety semovita served alongside hearty slow-cooked melon-seed egusi soup.',
    price: 1200,
    spiceLevel: 1,
    image: '/images/semo-egusi.jpg',
    initials: 'SE',
    objectPosition: 'object-center',
  },
  {
    id: 'poundo-yam-egusi',
    name: 'Poundo Yam & Egusi',
    category: 'swallows',
    description:
      'Soft, fluffy poundo yam paired with rich golden egusi soup.',
    price: 1500,
    spiceLevel: 1,
    image: '/images/poundo-yam-egusi.jpg',
    initials: 'PY',
    objectPosition: 'object-center',
  },
  {
    id: 'iyan-egusi',
    name: 'Iyan & Egusi',
    category: 'swallows',
    description:
      'Traditional smooth pounded yam served with generous leafy egusi soup.',
    price: 1800,
    spiceLevel: 1,
    image: '/images/iyan-egusi.jpg',
    initials: 'IE',
    objectPosition: 'object-center',
  },

  // === RICE & DAILY PLATES (6) ===
  {
    id: 'jollof-rice',
    name: 'Jollof Rice',
    category: 'rice',
    description:
      'Smoky party-style Nigerian jollof rice slow-cooked in rich tomato-pepper base.',
    price: 1500,
    spiceLevel: 2,
    image: '/images/jollof-rice.jpg',
    initials: 'JR',
    objectPosition: 'object-[50%_60%]',
    tag: 'Daily Classic',
  },
  {
    id: 'fried-rice',
    name: 'Fried Rice',
    category: 'rice',
    description:
      'Fragrant golden rice tossed with sweet veggies, savory seasoning, and crisp garnish.',
    price: 1800,
    spiceLevel: 1,
    image: '/images/fried-rice.jpg',
    initials: 'FR',
    objectPosition: 'object-center',
  },
  {
    id: 'white-rice',
    name: 'White Rice',
    category: 'rice',
    description:
      'Steamed fluffy long-grain white rice served with rich pepper stew and sweet plantain.',
    price: 1200,
    spiceLevel: 2,
    image: '/images/white-rice.jpg',
    initials: 'WR',
    objectPosition: 'object-center',
  },
  {
    id: 'yam-and-beans',
    name: 'Yam & Beans',
    category: 'rice',
    description:
      'Soft honey beans simmered in palm oil sauce with tender boiled yam chunks and plantain.',
    price: 1500,
    spiceLevel: 1,
    image: '/images/yam-and-beans.jpg',
    initials: 'YB',
    objectPosition: 'object-center',
  },
  {
    id: 'beans-and-bread',
    name: 'Beans & Bread',
    category: 'rice',
    description:
      'Campus classic: savory stewed beans paired with soft Agege bread and golden dodo.',
    price: 1200,
    spiceLevel: 1,
    image: '/images/beans-and-bread.jpg',
    initials: 'BB',
    objectPosition: 'object-center',
  },
  {
    id: 'fried-indomie',
    name: 'Fried Indomie',
    category: 'rice',
    description:
      'Wok-tossed spicy noodles loaded with bell peppers, sausage, and fried egg.',
    price: 1500,
    spiceLevel: 2,
    image: '/images/fried-indomie.jpg',
    initials: 'FI',
    objectPosition: 'object-center',
  },

  // === GRILLS & SIDES (3) ===
  {
    id: 'bbq',
    name: 'BBQ',
    category: 'grills',
    description:
      'Charcoal-grilled whole fish brushed with fiery house pepper sauce and roasted plantain.',
    price: 3500,
    spiceLevel: 2,
    image: '/images/bbq.jpg',
    initials: 'BQ',
    objectPosition: 'object-center',
    tag: 'Lounge Night',
  },
  {
    id: 'moi-moi',
    name: 'Moi Moi',
    category: 'grills',
    description:
      'Silky steamed bean pudding blended smooth with sweet red peppers and warm spices.',
    price: 500,
    spiceLevel: 1,
    image: '/images/moi-moi.jpg',
    initials: 'MM',
    objectPosition: 'object-center',
  },
  {
    id: 'salad',
    name: 'Salad',
    category: 'grills',
    description:
      'Crisp chilled creamy coleslaw tossed fresh as a cool balance for spicy plates.',
    price: 500,
    spiceLevel: 0,
    image: '/images/salad.jpg',
    initials: 'SL',
    objectPosition: 'object-center',
  },
];
