import CollectionsDirectory from '@/components/CollectionsDirectory';
import { fetchCatalogProducts } from '@/lib/sanity/client';

export const metadata = {
  title: 'Shop Collections — ZAYNAH',
  description:
    'Explore Bridal, Fine Jewelry, and Loose Natural Diamonds crafted by ZAYNAH in New York City.',
};

export default async function CollectionsPage() {
  const { products } = await fetchCatalogProducts();
  return <CollectionsDirectory products={products} />;
}
