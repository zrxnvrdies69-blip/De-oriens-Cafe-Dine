import { IMAGE_ASSETS } from './brandConfig';

export type MenuCategory =
  | 'Momos'
  | 'Chinese'
  | 'Pasta'
  | 'Sandwiches'
  | 'Beverages';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  price: string; // Empty string displays editable placeholder without inventing prices
  available: boolean;
  isSignature: boolean;
  image: string;
  imagePosition?: string;
  dietaryNote?: string;
}

export const MENU_CATEGORIES: MenuCategory[] = [
  'Momos',
  'Chinese',
  'Pasta',
  'Sandwiches',
  'Beverages',
];

export const DEFAULT_MENU_ITEMS: MenuItem[] = [
  {
    id: 'de-tandoori-momos',
    name: "De' Tandoori Momos",
    category: 'Momos',
    description:
      'A delicious tandoori-style momo speciality with a smoky spiced glaze and bold finish.',
    price: '',
    available: true,
    isSignature: true,
    image: IMAGE_ASSETS.heroMomos,
    imagePosition: '18% 58%',
    dietaryNote: 'Signature favourite',
  },
  {
    id: 'de-kurkure-momos',
    name: "De' Kurkure Momos",
    category: 'Momos',
    description:
      'A crispy, crunchy favourite for momo lovers, served golden with flavourful dips.',
    price: '',
    available: true,
    isSignature: true,
    image: IMAGE_ASSETS.heroMomos,
    imagePosition: '82% 62%',
    dietaryNote: 'Signature favourite',
  },
  {
    id: 'non-veg-kurkure-momos',
    name: 'Non-Veg Kurkure Momos',
    category: 'Momos',
    description:
      'Crispy coated non-vegetarian momos crafted for a rich crunch and savoury bite.',
    price: '',
    available: true,
    isSignature: false,
    image: IMAGE_ASSETS.heroMomos,
    imagePosition: '60% 52%',
    dietaryNote: 'Non-veg',
  },
  {
    id: 'hakka-noodles',
    name: 'Hakka Noodles',
    category: 'Chinese',
    description:
      'A classic Chinese-inspired favourite tossed with crisp vegetables and savoury aromatics.',
    price: '',
    available: true,
    isSignature: true,
    image: IMAGE_ASSETS.heroChinese,
    imagePosition: '50% 82%',
  },
  {
    id: 'fried-rice',
    name: 'Fried Rice',
    category: 'Chinese',
    description:
      'Fragrant wok-tossed rice paired seamlessly with our Indo-Chinese starters and sauces.',
    price: '',
    available: true,
    isSignature: false,
    image: IMAGE_ASSETS.heroChinese,
    imagePosition: '12% 58%',
  },
  {
    id: 'paneer-manchurian',
    name: 'Paneer Manchurian',
    category: 'Chinese',
    description:
      'A flavour-packed Indo-Chinese favourite coated in a glossy, savoury Manchurian glaze.',
    price: '',
    available: true,
    isSignature: true,
    image: IMAGE_ASSETS.heroChinese,
    imagePosition: '36% 24%',
  },
  {
    id: 'chili-potato-salad',
    name: 'Chili Potato Salad',
    category: 'Chinese',
    description:
      'Crispy tossed potato bites finished with sesame, spice, and vibrant fresh garnishes.',
    price: '',
    available: true,
    isSignature: false,
    image: IMAGE_ASSETS.heroChinese,
    imagePosition: '88% 48%',
  },
  {
    id: 'alfredo-white-sauce-pasta',
    name: 'Alfredo White Sauce Pasta',
    category: 'Pasta',
    description:
      'Creamy, comforting pasta folded in a rich white sauce with subtle herbs and golden bread.',
    price: '',
    available: true,
    isSignature: true,
    image: IMAGE_ASSETS.heroPasta,
    imagePosition: '50% 50%',
  },
  {
    id: 'veg-sandwich',
    name: 'Veg Sandwich',
    category: 'Sandwiches',
    description:
      'Golden grilled bread layered with crisp vegetables and comforting café flavours.',
    price: '',
    available: true,
    isSignature: false,
    image: IMAGE_ASSETS.heroBeverages,
    imagePosition: '80% 62%',
  },
  {
    id: 'kurkure-momos-grilled-cheese-sandwich',
    name: 'Kurkure Momos Grilled Cheese Sandwich',
    category: 'Sandwiches',
    description:
      'A playful fusion pairing crispy Kurkure momos with melted cheese inside toasted sourdough.',
    price: '',
    available: true,
    isSignature: false,
    image: IMAGE_ASSETS.kurkureSandwich,
    imagePosition: '46% 52%',
    dietaryNote: 'House fusion',
  },
  {
    id: 'kitkat-shake',
    name: 'KitKat Shake',
    category: 'Beverages',
    description:
      'A rich, chocolatey and refreshing shake topped with crisp wafer crunch.',
    price: '',
    available: true,
    isSignature: true,
    image: IMAGE_ASSETS.heroBeverages,
    imagePosition: '30% 48%',
  },
];

export const MENU_STORAGE_KEY = 'deoriens_editable_menu_v1';
