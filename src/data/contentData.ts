import { IMAGE_ASSETS } from './brandConfig';

export interface WhyChoosePoint {
  index: string;
  title: string;
  description: string;
  icon: 'food' | 'variety' | 'experience' | 'ordering';
}

export const WHY_CHOOSE_POINTS: WhyChoosePoint[] = [
  {
    index: '01',
    title: 'Delicious Food',
    description:
      'A selection of popular café favourites, momos, and Chinese-inspired dishes.',
    icon: 'food',
  },
  {
    index: '02',
    title: 'Variety of Flavours',
    description:
      'Something for different cravings, from crispy snacks to creamy pasta.',
    icon: 'variety',
  },
  {
    index: '03',
    title: 'Customer-Focused Experience',
    description:
      'A welcoming food experience and attention to customer satisfaction.',
    icon: 'experience',
  },
  {
    index: '04',
    title: 'Easy Ordering',
    description:
      'Convenient ways to discover the menu and place an order.',
    icon: 'ordering',
  },
];

export interface ReviewThemeCard {
  id: string;
  title: string;
  excerpt: string;
  attribution: string;
}

// Preserves the meaning of supplied review themes without fabricating customer names or quotes.
export const REVIEW_THEMES: ReviewThemeCard[] = [
  {
    id: 'ambience-taste',
    title: 'Ambience & Taste',
    excerpt: 'Beautiful ambience and tasty food highlighted consistently across guest feedback.',
    attribution: 'Theme from supplied Google reviews',
  },
  {
    id: 'presentation-variety',
    title: 'Presentation & Variety',
    excerpt: 'Great food presentation and a wide variety of café and Indo-Chinese choices.',
    attribution: 'Theme from supplied Google reviews',
  },
  {
    id: 'popular-momos',
    title: 'Popular Momos',
    excerpt: 'Signature tandoori and crispy kurkure momos remain standout favourites among diners.',
    attribution: 'Theme from supplied Google reviews',
  },
  {
    id: 'friendly-service',
    title: 'Warm Hospitality',
    excerpt: 'Friendly and helpful staff experiences remembered fondly by returning visitors.',
    attribution: 'Theme from supplied Google reviews',
  },
];

export type GalleryCategory =
  | 'All'
  | 'Signature Momos'
  | 'Chinese Specialities'
  | 'Pasta & Sandwiches'
  | 'Shakes & Beverages'
  | 'Food Presentation'
  | "DE' Indies Downtown Atmosphere";

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: Exclude<GalleryCategory, 'All'>;
  image: string;
  alt: string;
  imagePosition: string;
  spanClass: string;
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Signature Momos',
  'Chinese Specialities',
  'Pasta & Sandwiches',
  'Shakes & Beverages',
  'Food Presentation',
  "DE' Indies Downtown Atmosphere",
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-momos',
    title: "De' Tandoori & Kurkure Momos",
    caption: 'Crispy golden textures paired with smoky charred spice glazes and dual chutneys.',
    category: 'Signature Momos',
    image: IMAGE_ASSETS.heroMomos,
    alt: 'Representative platter of Tandoori and Kurkure Momos with chutney dips',
    imagePosition: '50% 50%',
    spanClass: 'md:col-span-2 md:row-span-2',
  },
  {
    id: 'gal-chinese',
    title: 'Indo-Chinese Table Spread',
    caption: 'Hakka Noodles, Fried Rice, Paneer Manchurian, and Chili Potato served piping hot.',
    category: 'Chinese Specialities',
    image: IMAGE_ASSETS.heroChinese,
    alt: 'Representative Indo-Chinese spread in matte dark stoneware bowls',
    imagePosition: '50% 50%',
    spanClass: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'gal-atmosphere',
    title: "Inside DE' Indies Downtown",
    caption: 'Warm brass lighting, dark walnut counters, and a contemporary kitchen atmosphere.',
    category: "DE' Indies Downtown Atmosphere",
    image: IMAGE_ASSETS.aboutKitchen,
    alt: 'Representative contemporary cafe kitchen interior with warm brass pendant lamps',
    imagePosition: '50% 45%',
    spanClass: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'gal-pasta',
    title: 'Alfredo White Sauce Pasta',
    caption: 'Velvety white sauce pasta finished with cracked pepper, herbs, and garlic toast.',
    category: 'Pasta & Sandwiches',
    image: IMAGE_ASSETS.heroPasta,
    alt: 'Representative bowl of creamy Alfredo White Sauce Pasta',
    imagePosition: '50% 50%',
    spanClass: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'gal-shake',
    title: 'KitKat Shake & Grilled Sandwich',
    caption: 'Decadent chilled chocolate wafer shake alongside a crisp grilled sandwich.',
    category: 'Shakes & Beverages',
    image: IMAGE_ASSETS.heroBeverages,
    alt: 'Representative KitKat Shake beside a toasted vegetable sandwich',
    imagePosition: '50% 48%',
    spanClass: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'gal-sandwich-fusion',
    title: 'Kurkure Momos Grilled Cheese',
    caption: 'Crispy spiced momos tucked inside bubbling cheese and toasted sourdough.',
    category: 'Food Presentation',
    image: IMAGE_ASSETS.kurkureSandwich,
    alt: 'Representative sliced Kurkure Momos Grilled Cheese Sandwich on dark basalt plate',
    imagePosition: '50% 52%',
    spanClass: 'md:col-span-2 md:row-span-1',
  },
];
