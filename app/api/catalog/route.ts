import { NextResponse } from 'next/server';
import { fetchCatalogProducts, fetchJournalStories } from '@/lib/sanity/client';

export async function GET() {
  const [catalog, journal] = await Promise.all([
    fetchCatalogProducts(),
    fetchJournalStories(),
  ]);

  return NextResponse.json({
    products: catalog.products,
    stories: journal.stories,
    source: catalog.source,
  });
}
