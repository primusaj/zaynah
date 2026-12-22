import HomeEditorial from '@/components/HomeEditorial';
import { fetchCatalogProducts, fetchJournalStories } from '@/lib/sanity/client';

export default async function HomePage() {
  const [catalog, journal] = await Promise.all([
    fetchCatalogProducts(),
    fetchJournalStories(),
  ]);

  return <HomeEditorial products={catalog.products} stories={journal.stories} />;
}
