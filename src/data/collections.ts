// Source: brand/product/fall-collection.md
import type { Collection } from './types';
import fallHero from '../../brand/product/images/fall/fall-collection-hero-v2.webp';

export const collections: Collection[] = [
  {
    slug: 'fall',
    name: 'The Fall Collection',
    season: 'Fall',
    tagline: 'The season for staying in.',
    intro: 'Fall has arrived. Meet four scents made for cooler nights, warm drinks, and staying in.',
    description:
      'Four fragrances inspired by crisp evenings, warm kitchens, falling leaves, and slow nights at home.',
    gridHeading: 'Four scents for cooler nights.',
    hero: {
      src: fallHero,
      alt: 'The four Fall Collection candles — Pumpkin Chai, Apple Cider Hearth, Vanilla Amber, and Cedar & Fig — on a travertine console in late-afternoon light, with Vanilla Amber lit in front.',
    },
    specs: [
      { label: 'Type', value: '3-wick candle' },
      { label: 'Size', value: '14.5 oz / 411 g' },
      { label: 'Burn time', value: 'Approximately 40–50 hours' },
      { label: 'Wax', value: 'Soy-blend wax' },
      { label: 'Wicks', value: 'Three cotton wicks' },
    ],
    moods: [
      { slug: 'warm-and-spiced', label: 'Warm & Spiced', cue: 'Cozy spice, kitchen warmth, familiar fall rituals.' },
      { slug: 'fruity-and-bright', label: 'Fruity & Bright', cue: 'Crisp fruit, lively spice, fresh autumn afternoons.' },
      { slug: 'soft-and-comforting', label: 'Soft & Comforting', cue: 'Creamy warmth, calm evenings, understated sweetness.' },
      { slug: 'woody-and-grounded', label: 'Woody & Grounded', cue: 'Fig, woods, depth, and a quiet sophisticated finish.' },
    ],
    products: ['pumpkin-chai', 'apple-cider-hearth', 'vanilla-amber', 'cedar-and-fig'],
    featuredProduct: 'vanilla-amber',
  },
];

/** The collection currently leading the site. */
export const ACTIVE_COLLECTION = 'fall';
