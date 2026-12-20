export const IMAGE_ASSETS = {
  heroMomos: '/src/assets/images/hero_momos_1797665960958.jpg',
  heroChinese: '/src/assets/images/hero_chinese_1797665962311.jpg',
  heroPasta: '/src/assets/images/hero_pasta_1797665964468.jpg',
  heroBeverages: '/src/assets/images/hero_beverages_1797665962327.jpg',
  aboutKitchen: '/src/assets/images/about_kitchen_1797665965347.jpg',
  kurkureSandwich: '/src/assets/images/dish_kurkure_sandwich_1797665963129.jpg',
} as const;

export const BRAND_CONFIG = {
  wordmark: "DE'ORIENS",
  name: "De'oriens Cafe & Dine",
  currentIdentity: "Now Cloud Kitchen in DE' Indies Downtown",
  associatedVenue: "DE' Indies Downtown",
  category:
    'Café, Indian Chinese, vegetarian and non-vegetarian food, snacks, beverages, and casual dining cuisine',
  tagline: 'Good Food. Great Moments. Unforgettable Flavours.',
  supportingTagline:
    "Your Favourite De'Oriens Flavours, Now at DE' Indies Downtown.",
  phoneDisplay: '+91 98108 58185',
  phoneHref: 'tel:+919810858185',
  addressFull:
    "CC Road, Near Indian Oil Petrol Pump, Inside DE' Indies Downtown, Raghav Nagar, Deoria, Uttar Pradesh 274001, India",
  addressShort: 'CC Road, Raghav Nagar, Deoria, Uttar Pradesh 274001',
  priceRange: '₹200–₹1,400 per person',
  googleRating: {
    score: '4.6',
    outOf: '5',
    reviewCount: '1,022',
    note: 'As provided in the supplied business listing',
  },
  // Replace with verified external URLs before launch. Empty values trigger safe fallbacks.
  orderingUrl: '',
  googleReviewsUrl:
    "https://www.google.com/search?q=De'oriens+Cafe+%26+Dine+DE'+Indies+Downtown+Deoria+reviews",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=DE'+Indies+Downtown+CC+Road+Raghav+Nagar+Deoria+Uttar+Pradesh+274001",
  googleMapsEmbedUrl:
    "https://maps.google.com/maps?q=CC%20Road%20Raghav%20Nagar%20Deoria%20Uttar%20Pradesh%20274001&t=&z=15&ie=UTF8&iwloc=&output=embed",
  socialLinks: [] as Array<{ label: string; href: string }>,
  copyright: "© 2026 De'oriens Cafe & Dine. All Rights Reserved.",
  representativePhotoNote:
    'Representative culinary imagery shown. Replace with authentic De’Oriens photographs before launch.',
} as const;
