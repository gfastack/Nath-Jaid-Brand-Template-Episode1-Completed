// Source: brand/product/fall-collection.md (including vessel accent colors)
import type { Product } from './types';
import pumpkinChai from '../../brand/product/images/fall/pumpkin-chai-v2.webp';
import appleCiderHearth from '../../brand/product/images/fall/apple-cider-hearth-v2.webp';
import vanillaAmber from '../../brand/product/images/fall/vanilla-amber-v2.webp';
import cedarAndFig from '../../brand/product/images/fall/cedar-and-fig-v2.webp';

export const products: Product[] = [
  {
    slug: 'pumpkin-chai',
    name: 'Pumpkin Chai',
    collection: 'fall',
    price: 24,
    vessel: 'Translucent burnt terracotta',
    vesselColor: '#B65F43',
    mood: 'warm-and-spiced',
    shortNotes: ['Pumpkin', 'Cinnamon', 'Vanilla'],
    scentNotes: ['spiced pumpkin', 'cinnamon bark', 'vanilla cream'],
    structure: { top: 'Spiced Pumpkin', heart: 'Cinnamon Bark', base: 'Vanilla Cream' },
    feeling: 'Warm, comforting, cozy.',
    description:
      'Spiced pumpkin, cinnamon bark, and smooth vanilla fill the room with everything we love about fall.',
    story: 'Made for the first cool evening when opening the windows suddenly feels like fall.',
    images: [
      {
        src: pumpkinChai,
        alt: 'Pumpkin Chai three-wick candle in translucent burnt-terracotta glass on a travertine block, with a cinnamon stick and a dried maple leaf.',
      },
    ],
  },
  {
    slug: 'apple-cider-hearth',
    name: 'Apple Cider Hearth',
    collection: 'fall',
    price: 24,
    vessel: 'Translucent honey-gold',
    vesselColor: '#A56A32',
    mood: 'fruity-and-bright',
    shortNotes: ['Apple', 'Cinnamon', 'Warm Woods'],
    scentNotes: ['crisp apple', 'cinnamon', 'clove', 'warm woods'],
    structure: { top: 'Crisp Apple', heart: 'Cinnamon and Clove', base: 'Warm Woods' },
    feeling: 'A fresh fall afternoon moving into a cozy evening.',
    description:
      'Crisp apple and warm spices settle into soft woods for a scent that feels like cider simmering in the kitchen.',
    story: 'Made for afternoons that begin outdoors and end beside a warm kitchen.',
    images: [
      {
        src: appleCiderHearth,
        alt: 'Apple Cider Hearth three-wick candle in translucent honey-gold glass on a travertine block, with an apple slice and two cloves.',
      },
    ],
  },
  {
    slug: 'vanilla-amber',
    name: 'Vanilla Amber',
    collection: 'fall',
    price: 24,
    vessel: 'Translucent champagne gold',
    vesselColor: '#C79A4A',
    mood: 'soft-and-comforting',
    shortNotes: ['Vanilla', 'Golden Amber', 'Sandalwood'],
    scentNotes: ['Madagascar vanilla', 'golden amber', 'sandalwood'],
    structure: { top: 'Madagascar Vanilla', heart: 'Golden Amber', base: 'Sandalwood' },
    feeling: 'Warm, relaxing, understated.',
    description:
      'Creamy vanilla meets golden amber and sandalwood for a warm fragrance made for slow evenings.',
    story: 'Soft light, a quiet room, and nowhere else to be.',
    images: [
      {
        src: vanillaAmber,
        alt: 'Vanilla Amber three-wick candle in translucent champagne-gold glass on a travertine block, with a dried vanilla pod and a small gold stone.',
      },
    ],
  },
  {
    slug: 'cedar-and-fig',
    name: 'Cedar & Fig',
    collection: 'fall',
    price: 24,
    vessel: 'Translucent deep evergreen',
    vesselColor: '#183F35',
    mood: 'woody-and-grounded',
    shortNotes: ['Fig', 'Cedarwood', 'Tonka Bean'],
    scentNotes: ['ripe fig', 'cedarwood', 'tonka bean'],
    structure: { top: 'Ripe Fig', heart: 'Cedarwood', base: 'Tonka Bean' },
    feeling: 'Earthy, sophisticated, slightly mysterious.',
    description:
      'Ripe fig softens into cedarwood and tonka bean for a rich scent with a quiet, woody finish.',
    story: 'A deep, grounded fragrance for nights that arrive a little earlier.',
    images: [
      {
        src: cedarAndFig,
        alt: 'Cedar & Fig three-wick candle in translucent deep-evergreen glass on a travertine block, with a halved fig and a cedar sprig.',
      },
    ],
  },
];
