import { collections, ACTIVE_COLLECTION } from './collections';
import { products } from './products';

export * from './types';
export { collections, products, ACTIVE_COLLECTION };
export { site, seasons, formatPrice } from './site';

export function getCollection(slug: string) {
  const collection = collections.find((c) => c.slug === slug);
  if (!collection) throw new Error(`Unknown collection: ${slug}`);
  return collection;
}

export function getProduct(slug: string) {
  const product = products.find((p) => p.slug === slug);
  if (!product) throw new Error(`Unknown product: ${slug}`);
  return product;
}

export function getCollectionProducts(slug: string) {
  return getCollection(slug).products.map(getProduct);
}

export function getMood(collectionSlug: string, moodSlug: string) {
  return getCollection(collectionSlug).moods.find((m) => m.slug === moodSlug);
}

export function getProductsByMood(collectionSlug: string, moodSlug: string) {
  return getCollectionProducts(collectionSlug).filter((p) => p.mood === moodSlug);
}

export const productUrl = (slug: string) => `/products/${slug}`;
export const collectionUrl = (slug: string) => `/collections/${slug}`;
