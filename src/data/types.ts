import type { ImageMetadata } from 'astro';

export interface Picture {
  src: ImageMetadata;
  alt: string;
}

export interface ScentMood {
  slug: string;
  label: string;
  /** Short customer cue shown under the mood label. */
  cue: string;
}

export interface Spec {
  label: string;
  value: string;
}

export interface Product {
  slug: string;
  name: string;
  collection: string;
  price: number;
  vessel: string;
  /** Vessel glass color from the approved image brief; used for small accents only. */
  vesselColor: string;
  mood: string;
  shortNotes: string[];
  scentNotes: string[];
  structure: { top: string; heart: string; base: string };
  feeling: string;
  description: string;
  story: string;
  /** First image is the primary image. Add more and the gallery picks them up. */
  images: Picture[];
}

export interface Collection {
  slug: string;
  name: string;
  season: string;
  tagline: string;
  /** Short lead used under the hero headline. */
  intro: string;
  description: string;
  /** Heading above the homepage product grid. */
  gridHeading: string;
  hero: Picture;
  specs: Spec[];
  moods: ScentMood[];
  /** Product slugs in display order. */
  products: string[];
  featuredProduct: string;
}
