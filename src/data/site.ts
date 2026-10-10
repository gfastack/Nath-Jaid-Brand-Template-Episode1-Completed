// Site-wide copy and navigation. Brand language comes from brand/voice.md and brand/README.md.
import { ACTIVE_COLLECTION } from './collections';
import ourStoryHero from '../../brand/product/images/our-story-hero.webp';

const activeCollectionUrl = `/collections/${ACTIVE_COLLECTION}`;

export const site = {
  name: 'NATH & JAID',
  tagline: 'Light the moment.',
  description:
    'NATH & JAID makes seasonal candles inspired by seasons, memories, and everyday moments — made to make a room feel different the moment it is lit.',
  // Company details: brand/README.md#company-details
  email: 'info@nathjaid.com',
  freeShippingThreshold: 35,
  announcement: 'Complimentary shipping on orders of $35 or more.',
  nav: [
    { label: 'Home', href: '/' },
    { label: 'Shop', href: `${activeCollectionUrl}#shop` },
    { label: 'Collection', href: activeCollectionUrl },
    { label: 'Our Story', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ],
  ourStoryImage: {
    src: ourStoryHero,
    alt: 'Two people in linen aprons pouring creamy wax into amber glass candle vessels and setting wicks on a travertine worktop, beside bowls of wax flakes and whole spices and a lit NATH & JAID candle in deep green glass.',
  },
  // TODO: placeholder links point to each platform's homepage until official handles are confirmed.
  social: [
    { label: 'Instagram', href: 'https://www.instagram.com/' },
    { label: 'TikTok', href: 'https://www.tiktok.com/' },
    { label: 'Pinterest', href: 'https://www.pinterest.com/' },
    { label: 'YouTube', href: 'https://www.youtube.com/' },
  ],
};

// Seasonal accents from brand/color.md, used for the seasonal-collections list.
export const seasons = [
  { name: 'Spring', color: '#A8B59B' },
  { name: 'Summer', color: '#D7A84D' },
  { name: 'Fall', color: '#B65F43' },
  { name: 'Holiday', color: '#7A3037' },
];

export const formatPrice = (amount: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(amount);
