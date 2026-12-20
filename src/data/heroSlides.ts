import { IMAGE_ASSETS } from './brandConfig';

export interface HeroSlide {
  id: 'momos' | 'chinese' | 'pasta' | 'refresh';
  navLabel: string;
  headline: string;
  subline: string;
  featuredDishes: string[];
  menuCategory: string;
  backgroundHex: string;
  surfaceAccentHex: string;
  glowHex: string;
  textTone: 'light' | 'dark';
  image: string;
  imageAlt: string;
  imagePosition: string;
  garnishColor: string;
  secondaryGarnishColor: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'momos',
    navLabel: 'Momos',
    headline: 'MOMOS',
    subline: 'Crispy Outside. Juicy Inside. Irresistibly Delicious.',
    featuredDishes: [
      "De'Tandoori Momos",
      "De' Kurkure Momos",
      'Non-Veg Kurkure Momos',
      'Hakka-style Momos',
    ],
    menuCategory: 'Momos',
    backgroundHex: '#8F432D',
    surfaceAccentHex: '#B65F43',
    glowHex: 'rgba(215, 166, 91, 0.28)',
    textTone: 'light',
    image: IMAGE_ASSETS.heroMomos,
    imageAlt:
      "Representative platter of smoky charred Tandoori Momos and golden crispy Kurkure Momos served with red chili and mint chutneys",
    imagePosition: 'center center',
    garnishColor: '#D7A65B',
    secondaryGarnishColor: '#F7EBDD',
  },
  {
    id: 'chinese',
    navLabel: 'Chinese',
    headline: 'CHINESE',
    subline: 'Bold Flavours. Perfectly Crafted. Made to Crave.',
    featuredDishes: [
      'Hakka Noodles',
      'Fried Rice',
      'Paneer Manchurian',
      'Chili Potato Salad',
    ],
    menuCategory: 'Chinese',
    backgroundHex: '#1F2821',
    surfaceAccentHex: '#2F3B31',
    glowHex: 'rgba(215, 166, 91, 0.18)',
    textTone: 'light',
    image: IMAGE_ASSETS.heroChinese,
    imageAlt:
      'Representative Indo-Chinese spread featuring Hakka Noodles, Fried Rice, Paneer Manchurian, and Chili Potato in dark stoneware bowls',
    imagePosition: 'center center',
    garnishColor: '#D7A65B',
    secondaryGarnishColor: '#B65F43',
  },
  {
    id: 'pasta',
    navLabel: 'Pasta',
    headline: 'PASTA',
    subline: 'Creamy Comfort in Every Bite.',
    featuredDishes: ['Alfredo White Sauce Pasta'],
    menuCategory: 'Pasta',
    backgroundHex: '#DFCAAE',
    surfaceAccentHex: '#E8D4BC',
    glowHex: 'rgba(182, 95, 67, 0.14)',
    textTone: 'dark',
    image: IMAGE_ASSETS.heroPasta,
    imageAlt:
      'Representative bowl of creamy Alfredo White Sauce Pasta garnished with shaved parmesan, cracked black pepper, sautéed mushrooms, and herb garlic bread',
    imagePosition: 'center center',
    garnishColor: '#6B4226',
    secondaryGarnishColor: '#B65F43',
  },
  {
    id: 'refresh',
    navLabel: 'Beverages',
    headline: 'REFRESH',
    subline: 'Sip Something Special. Make Every Moment Better.',
    featuredDishes: [
      'KitKat Shake',
      'Veg Sandwich',
      'Kurkure Momos Grilled Cheese Sandwich',
    ],
    menuCategory: 'Beverages',
    backgroundHex: '#2C1B13',
    surfaceAccentHex: '#432A1E',
    glowHex: 'rgba(215, 166, 91, 0.24)',
    textTone: 'light',
    image: IMAGE_ASSETS.heroBeverages,
    imageAlt:
      'Representative tall KitKat chocolate shake alongside a golden toasted grilled vegetable sandwich',
    imagePosition: 'center center',
    garnishColor: '#D7A65B',
    secondaryGarnishColor: '#E8D4BC',
  },
];
