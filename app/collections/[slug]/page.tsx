import { notFound } from 'next/navigation';
import CollectionsDirectory from '@/components/CollectionsDirectory';
import { COLLECTIONS } from '@/lib/catalog';
import { fetchCatalogProducts } from '@/lib/sanity/client';

export function generateStaticParams() {
  return COLLECTIONS.map((col) => ({ slug: col.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const col = COLLECTIONS.find((c) => c.slug === slug);
  if (!col) return { title: 'Collection — ZAYNAH' };
  return {
    title: `${col.title} — ZAYNAH`,
    description: col.description,
  };
}

export default async function CollectionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const collection = COLLECTIONS.find((c) => c.slug === slug);
  if (!collection) notFound();

  const { products } = await fetchCatalogProducts();
  return <CollectionsDirectory products={products} activeCollection={collection} />;
}
