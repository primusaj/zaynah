'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ArrowRight, Search, X } from 'lucide-react';
import {
  PRIMARY_COLLECTIONS,
  formatCurrency,
  type JewelryProduct,
} from '@/lib/catalog';

interface SearchPageProps {
  products: JewelryProduct[];
}

const SUGGESTED_TERMS = [
  'Oval',
  'East-West',
  'Emerald',
  'Champagne',
  'Pinky',
  'Bezel',
  'Earrings',
  'Diamond',
];

export default function SearchPage({ products }: SearchPageProps) {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') ?? '';
  const [query, setQuery] = useState(initialQuery);
  const [collectionFilter, setCollectionFilter] = useState<'all' | 'Bridal' | 'Fine Jewelry' | 'Loose Natural Diamonds'>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = products;

    if (collectionFilter !== 'all') {
      list = list.filter((p) => p.collection === collectionFilter);
    }

    if (q) {
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.collection.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.summary.toLowerCase().includes(q) ||
          p.specs.some((s) => s.toLowerCase().includes(q)) ||
          p.metals.some((m) => m.toLowerCase().includes(q))
      );
    }

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    }

    return list;
  }, [products, query, collectionFilter, sortBy]);

  return (
    <main className="bg-white">
      {/* Luxury Split Search Hero with Model Beauty Anchorage */}
      <section className="mx-auto max-w-[1440px] px-6 pt-8 pb-16 lg:px-10">
        <nav aria-label="Breadcrumb" className="text-[11px] text-[#525C64]">
          <Link href="/" className="underline underline-offset-4 hover:text-[#0F3D2E]">
            Home
          </Link>
          <span className="mx-1.5">/</span>
          <span className="text-[#111820]">Search</span>
        </nav>

        <div className="mt-8 grid grid-cols-1 items-stretch overflow-hidden border border-[#E2E6E4] lg:grid-cols-12">
          {/* Left: Oversized Editorial Search Field */}
          <div className="flex flex-col justify-center bg-white p-8 lg:col-span-7 lg:p-16">
            <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#0F3D2E]">
              ZAYNAH Archive · Discovery
            </p>
            <h1 className="mt-2 font-serif text-4xl font-normal leading-[1.06] text-[#111820] lg:text-6xl">
              Search the collection
            </h1>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#525C64]">
              Explore bridal engagement silhouettes, everyday solid 18k gold icons, and certified natural diamonds from Antwerp and Botswana.
            </p>

            {/* Monumental Hairline Search Bar */}
            <div className="mt-9 flex items-center gap-4 border-b-2 border-[#0F3D2E] pb-3.5">
              <Search className="h-5 w-5 shrink-0 text-[#0F3D2E]" strokeWidth={1.5} />
              <label htmlFor="archive-search-input" className="sr-only">
                Search ZAYNAH jewelry
              </label>
              <input
                id="archive-search-input"
                type="search"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search oval bezel, champagne pinky, emerald cut…"
                className="w-full bg-white font-serif text-2xl text-[#111820] placeholder:text-[#98A19D] focus:outline-none sm:text-3xl"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#525C64] hover:bg-[#EEF3F1] hover:text-[#111820]"
                >
                  <X className="h-4 w-4" strokeWidth={1.5} />
                </button>
              )}
            </div>

            {/* Suggested Search Terms */}
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs">
              <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#525C64]">
                Popular:
              </span>
              {SUGGESTED_TERMS.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => setQuery(term)}
                  className={`border-b pb-0.5 transition-colors ${
                    query.toLowerCase() === term.toLowerCase()
                      ? 'border-[#0F3D2E] font-medium text-[#0F3D2E]'
                      : 'border-transparent text-[#111820] hover:border-[#0F3D2E] hover:text-[#0F3D2E]'
                  }`}
                >
                  {term}
                </button>
              ))}
            </div>

            {/* Collection Filter Strip */}
            <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-[#E2E6E4] pt-6 text-[11px] font-medium uppercase tracking-[0.14em]">
              {(['all', 'Bridal', 'Fine Jewelry', 'Loose Natural Diamonds'] as const).map((col) => {
                const active = collectionFilter === col;
                return (
                  <button
                    key={col}
                    type="button"
                    onClick={() => setCollectionFilter(col)}
                    data-active={active}
                    className={`lux-underline whitespace-nowrap ${
                      active
                        ? col === 'Loose Natural Diamonds'
                          ? 'text-[#0B1F3A]'
                          : 'text-[#0F3D2E]'
                        : 'text-[#525C64] hover:text-[#111820]'
                    }`}
                  >
                    {col === 'all' ? 'All Pieces' : col}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Editorial Model Beauty Anchor */}
          <Link
            href="/products/solis-sculptural-drop-hoops"
            className="group relative min-h-[420px] overflow-hidden bg-[#1D2420] lg:col-span-5 lg:min-h-[560px]"
          >
            <img
              src="/assets/aistudio/1_474d069a.jpeg"
              alt="Model in espresso knitwear wearing sculptural hammered 18k gold teardrop earrings"
              referrerPolicy="no-referrer"
              className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0F3D2E]/88 via-[#0F3D2E]/15 to-transparent"
            />
            <div className="absolute right-7 bottom-7 left-7 text-white lg:right-9 lg:bottom-9 lg:left-9">
              <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#E6D6B8]">
                Featured Icon · As Worn
              </p>
              <p className="mt-1 font-serif text-2xl font-normal leading-snug lg:text-3xl">
                Solis Sculptural Drop Hoops
              </p>
              <span className="mt-3 inline-flex items-center gap-1.5 border-b border-[#E6D6B8] pb-0.5 text-[10px] font-medium uppercase tracking-[0.16em] text-white">
                View Piece <ArrowRight className="h-3 w-3" strokeWidth={1.5} />
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* Results Section */}
      <section className="mx-auto max-w-[1440px] px-6 pb-24 lg:px-10">
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[#E2E6E4] pb-4 sm:flex-row sm:items-center">
          <div className="text-xs text-[#525C64]">
            <span className="font-medium text-[#111820] tabular-nums">{results.length}</span>{' '}
            {results.length === 1 ? 'piece' : 'pieces'}
            {query.trim() ? ` matching “${query.trim()}”` : ' in the archive'}
            {collectionFilter !== 'all' ? ` · ${collectionFilter}` : ''}
          </div>

          <div className="flex items-center gap-3">
            <label
              htmlFor="search-sort"
              className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#525C64]"
            >
              Sort
            </label>
            <select
              id="search-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'featured' | 'price-asc' | 'price-desc')}
              className="border border-[#D4DAD7] bg-white px-3 py-2 text-xs text-[#111820] focus:border-[#0F3D2E] focus:outline-none"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {results.length === 0 ? (
          <div className="py-16 text-center">
            <h2 className="font-serif text-3xl text-[#111820]">
              No pieces matched “{query.trim()}”
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm text-[#525C64]">
              Try searching for a silhouette like &ldquo;oval&rdquo;, &ldquo;bezel&rdquo;, &ldquo;emerald&rdquo;, or &ldquo;pinky&rdquo; — or explore one of our primary collections.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-5">
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setCollectionFilter('all');
                }}
                className="bg-[#0F3D2E] px-7 py-3 text-xs font-medium uppercase tracking-[0.14em] text-white hover:bg-[#164F3C]"
              >
                Reset Search
              </button>
              {PRIMARY_COLLECTIONS.map((col) => (
                <Link
                  key={col.slug}
                  href={`/collections/${col.slug}`}
                  className="border-b border-[#0B1F3A] pb-0.5 text-xs font-medium uppercase tracking-[0.14em] text-[#0B1F3A] hover:opacity-75"
                >
                  {col.label}
                </Link>
              ))}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
            {results.map((product) => {
              const isDiamond = product.collection === 'Loose Natural Diamonds';
              return (
                <Link
                  key={product.id}
                  href={`/products/${product.slug}`}
                  className="group flex flex-col text-center"
                >
                  <div className="relative aspect-square w-full overflow-hidden bg-[#F4F6F5]">
                    <span
                      className={`absolute top-3 left-3 z-10 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.08em] ${
                        isDiamond
                          ? 'bg-[#0B1F3A] text-white'
                          : 'bg-white/95 text-[#0F3D2E]'
                      }`}
                    >
                      {isDiamond
                        ? 'Natural'
                        : product.availability === 'Ready to Ship'
                          ? 'Ready To Gift'
                          : 'Made To Order'}
                    </span>
                    <img
                      src={product.image}
                      alt={product.alt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <div
                      className={`absolute inset-x-0 bottom-0 translate-y-full py-2.5 text-[10px] font-medium uppercase tracking-[0.16em] text-white transition-transform duration-300 group-hover:translate-y-0 ${
                        isDiamond ? 'bg-[#0B1F3A]/92' : 'bg-[#0F3D2E]/92'
                      }`}
                    >
                      View Details
                    </div>
                  </div>
                  <h2 className="mt-4 text-[11px] font-medium uppercase tracking-[0.06em] text-[#111820] group-hover:text-[#0F3D2E]">
                    {product.title}
                  </h2>
                  <div className="mt-1 text-xs text-[#525C64] tabular-nums">
                    {formatCurrency(product.price)}
                  </div>
                </Link>
              );
            })}
          </div>
        )}

        {/* Calm Midnight Blue Bespoke & Guide Callout */}
        <div className="mt-20 flex flex-col items-start justify-between gap-6 bg-[#0B1F3A] px-8 py-12 text-white md:flex-row md:items-center lg:px-14">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#E6D6B8]">
              Looking For Something One-of-a-Kind?
            </p>
            <h2 className="mt-1 font-serif text-3xl font-normal text-white">
              Design your piece live in 3D or read our buying guides.
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <Link
              href="/designer"
              className="bg-white px-7 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#0B1F3A] transition-colors hover:bg-[#EEF2F7] whitespace-nowrap"
            >
              3D Ring Designer
            </Link>
            <Link
              href="/guides"
              className="border-b border-[#E6D6B8] pb-0.5 text-xs font-medium uppercase tracking-[0.14em] text-[#E6D6B8] hover:opacity-80 whitespace-nowrap"
            >
              Product Guides
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
