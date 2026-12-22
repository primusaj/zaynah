'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, Search, X } from 'lucide-react';
import { CATALOG_PRODUCTS, PRIMARY_COLLECTIONS, formatCurrency } from '@/lib/catalog';
import { useStore } from '@/lib/store-context';

export default function SearchDrawer() {
  const router = useRouter();
  const { searchOpen, setSearchOpen } = useStore();
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return CATALOG_PRODUCTS.slice(0, 4);
    return CATALOG_PRODUCTS.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.collection.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.specs.some((s) => s.toLowerCase().includes(q))
    ).slice(0, 4);
  }, [query]);

  if (!searchOpen) return null;

  function goToFullSearch(q?: string) {
    const trimmed = (q ?? query).trim();
    setSearchOpen(false);
    router.push(trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : '/search');
  }

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-[#0B1F3A]/45"
      role="dialog"
      aria-modal="true"
      aria-label="Search ZAYNAH"
      onClick={() => setSearchOpen(false)}
    >
      <div
        className="w-full border-b border-[#E2E6E4] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-8 px-6 py-8 lg:grid-cols-12 lg:gap-10 lg:px-10 lg:py-10">
          {/* Left: Refined Live Search Controls & Results */}
          <div className="flex flex-col lg:col-span-8">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                goToFullSearch();
              }}
              className="flex items-center gap-4 border-b-2 border-[#0F3D2E] pb-3"
            >
              <Search className="h-5 w-5 shrink-0 text-[#0F3D2E]" strokeWidth={1.5} />
              <input
                type="search"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') setSearchOpen(false);
                }}
                placeholder="Search Bridal, Fine Jewelry, Loose Natural Diamonds…"
                className="w-full bg-white font-serif text-2xl text-[#111820] placeholder:text-[#98A19D] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="text-[11px] uppercase tracking-[0.12em] text-[#525C64] hover:text-[#111820]"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[#111820] hover:bg-[#EEF3F1]"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </form>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-4 text-[11px] uppercase tracking-[0.13em] text-[#525C64]">
              <div className="flex flex-wrap items-center gap-5">
                {PRIMARY_COLLECTIONS.map((col) => (
                  <Link
                    key={col.slug}
                    href={`/collections/${col.slug}`}
                    onClick={() => setSearchOpen(false)}
                    className="text-[#111820] underline-offset-4 hover:text-[#0F3D2E] hover:underline"
                  >
                    {col.label}
                  </Link>
                ))}
              </div>
              <Link
                href={query.trim() ? `/search?q=${encodeURIComponent(query.trim())}` : '/search'}
                onClick={() => setSearchOpen(false)}
                className="inline-flex items-center gap-1.5 font-medium text-[#0B1F3A] underline-offset-4 hover:underline"
              >
                <span>Open Full Search</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </Link>
            </div>

            <div className="mt-7">
              <div className="mb-4 text-[10px] font-medium uppercase tracking-[0.18em] text-[#0F3D2E]">
                {query.trim()
                  ? `Showing top ${results.length} result${results.length === 1 ? '' : 's'} for “${query.trim()}”`
                  : 'Curated Suggestions'}
              </div>

              {results.length === 0 ? (
                <p className="py-10 text-center text-sm text-[#525C64]">
                  No pieces matched your search. Try &ldquo;oval&rdquo;, &ldquo;pinky&rdquo;, &ldquo;emerald&rdquo;, or{' '}
                  <button
                    type="button"
                    onClick={() => goToFullSearch('')}
                    className="underline underline-offset-4 text-[#0F3D2E]"
                  >
                    browse the full search page
                  </button>
                  .
                </p>
              ) : (
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                  {results.map((product) => (
                    <Link
                      key={product.id}
                      href={`/products/${product.slug}`}
                      onClick={() => setSearchOpen(false)}
                      className="group text-center"
                    >
                      <div className="aspect-square overflow-hidden bg-[#F4F6F5]">
                        <img
                          src={product.image}
                          alt={product.alt}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                        />
                      </div>
                      <div className="mt-2.5 text-[11px] font-medium uppercase tracking-[0.06em] text-[#111820] group-hover:text-[#0F3D2E]">
                        {product.title}
                      </div>
                      <div className="mt-0.5 text-[11px] text-[#525C64] tabular-nums">
                        {formatCurrency(product.price)}
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right: Editorial Model Beauty Anchor */}
          <Link
            href="/products/solis-sculptural-drop-hoops"
            onClick={() => setSearchOpen(false)}
            className="group relative hidden overflow-hidden bg-[#1D2420] lg:col-span-4 lg:flex lg:min-h-[340px]"
          >
            <img
              src="/assets/aistudio/1_474d069a.jpeg"
              alt="Model in espresso knitwear wearing sculptural hammered 18k gold teardrop earrings"
              referrerPolicy="no-referrer"
              className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0F3D2E]/88 via-transparent to-transparent"
            />
            <div className="relative z-10 mt-auto p-6 text-white">
              <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#E6D6B8]">
                As Worn · Featured
              </p>
              <p className="mt-1 font-serif text-2xl font-normal">
                Solis Sculptural Drop Hoops
              </p>
              <span className="mt-2 inline-flex items-center gap-1 border-b border-[#E6D6B8] pb-0.5 text-[10px] uppercase tracking-[0.14em]">
                Shop Piece <ArrowRight className="h-3 w-3" strokeWidth={1.5} />
              </span>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
