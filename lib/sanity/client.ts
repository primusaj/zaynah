import { createClient } from '@sanity/client';
import {
  CATALOG_PRODUCTS,
  JOURNAL_STORIES,
  type JewelryProduct,
  type JournalStory,
} from '@/lib/catalog';

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID?.trim();
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET?.trim() || 'production';

export const isSanityConfigured = Boolean(projectId);

export const sanityClient = isSanityConfigured
  ? createClient({
      projectId: projectId!,
      dataset,
      apiVersion: '2025-02-01',
      useCdn: true,
      token: process.env.SANITY_API_READ_TOKEN || undefined,
    })
  : null;

const PRODUCTS_QUERY = `*[_type == "product"] | order(orderRank asc) {
  "id": _id,
  "slug": slug.current,
  title,
  category,
  collection,
  price,
  "image": mainImage.asset->url,
  "alt": mainImage.alt,
  summary,
  specs,
  metals,
  defaultMetal
}`;

const JOURNAL_QUERY = `*[_type == "journalStory"] | order(publishedAt desc) {
  "id": _id,
  "slug": slug.current,
  kicker,
  title,
  excerpt,
  readTime,
  publishedAt,
  "image": coverImage.asset->url,
  body
}`;

export async function fetchCatalogProducts(): Promise<{
  products: JewelryProduct[];
  source: 'sanity' | 'atelier-default';
}> {
  if (!sanityClient) {
    return { products: CATALOG_PRODUCTS, source: 'atelier-default' };
  }

  try {
    const data = await sanityClient.fetch<JewelryProduct[]>(PRODUCTS_QUERY);
    if (Array.isArray(data) && data.length > 0) {
      return { products: data, source: 'sanity' };
    }
  } catch (error) {
    console.warn('Sanity catalog fetch fell back to atelier defaults:', error);
  }
  return { products: CATALOG_PRODUCTS, source: 'atelier-default' };
}

export async function fetchJournalStories(): Promise<{
  stories: JournalStory[];
  source: 'sanity' | 'atelier-default';
}> {
  if (!sanityClient) {
    return { stories: JOURNAL_STORIES, source: 'atelier-default' };
  }

  try {
    const data = await sanityClient.fetch<JournalStory[]>(JOURNAL_QUERY);
    if (Array.isArray(data) && data.length > 0) {
      return { stories: data, source: 'sanity' };
    }
  } catch (error) {
    console.warn('Sanity journal fetch fell back to atelier defaults:', error);
  }
  return { stories: JOURNAL_STORIES, source: 'atelier-default' };
}
