import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { fetchCatalogProducts } from '@/lib/sanity/client';
import SearchPage from '@/components/SearchPage';

export const metadata: Metadata = {
  title: 'Search the Archive | ZAYNAH',
  description:
    'Search ZAYNAH bridal engagement rings, fine 18k gold jewelry, and certified loose natural diamonds.',
  openGraph: {
    title: 'Search the Archive | ZAYNAH',
    description:
      'Search ZAYNAH bridal engagement rings, fine 18k gold jewelry, and certified loose natural diamonds.',
    type: 'website',
  },
};

export default async function SearchRoute() {
  const { products } = await fetchCatalogProducts();

  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1440px] px-6 py-24 text-sm text-[#525C64] lg:px-10">
          Loading ZAYNAH search…
        </div>
      }
    >
      <SearchPage products={products} />
    </Suspense>
  );
}
