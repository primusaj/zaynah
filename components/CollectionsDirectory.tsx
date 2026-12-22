'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Grid2X2,
  LayoutGrid,
} from 'lucide-react';
import {
  METALS,
  PRIMARY_COLLECTIONS,
  formatCurrency,
  type CollectionInfo,
  type JewelryProduct,
  type MetalId,
} from '@/lib/catalog';
import { getCollectionEditorialStory } from '@/lib/guides';
import { useStore } from '@/lib/store-context';

interface CollectionsDirectoryProps {
  products: JewelryProduct[];
  activeCollection?: CollectionInfo | null;
}

const ITEMS_PER_PAGE = 8;

export default function CollectionsDirectory({
  products,
  activeCollection = null,
}: CollectionsDirectoryProps) {
  const { recentlyViewed } = useStore();
  const [filterOpen, setFilterOpen] = useState(false);
  const [density, setDensity] = useState<'4col' | '2col'>('4col');
  const [metalFilter, setMetalFilter] = useState<'all' | MetalId>('all');
  const [shipFilter, setShipFilter] = useState<'all' | JewelryProduct['shipWindow']>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');
  const [page, setPage] = useState(1);

  const isVault =
    activeCollection?.slug === 'loose-natural-diamonds' ||
    activeCollection?.slug === 'diamond-vault';

  const filtered = useMemo(() => {
    let list = activeCollection
      ? products.filter(
          (p) => p.collectionSlug === activeCollection.slug || p.tags.includes(activeCollection.slug)
        )
      : products;

    if (metalFilter !== 'all') {
      list = list.filter((p) => p.metals.includes(metalFilter));
    }
    if (shipFilter !== 'all') {
      list = list.filter((p) => p.shipWindow === shipFilter);
    }
    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [products, activeCollection, metalFilter, shipFilter, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice((safePage - 1) * ITEMS_PER_PAGE, safePage * ITEMS_PER_PAGE);

  const story = getCollectionEditorialStory(activeCollection?.slug);
  const pageTitle = activeCollection
    ? activeCollection.title
    : 'All Collections';
  const pageDesc = activeCollection
    ? activeCollection.description
    : 'Explore Bridal, Fine Jewelry, and Loose Natural Diamonds — crafted with ethical materials and quiet precision in New York City.';

  const firstBatch = pageItems.slice(0, 4);
  const secondBatch = pageItems.slice(4);

  const renderProductCard = (product: JewelryProduct) => {
    const isDiamond = product.collection === 'Loose Natural Diamonds';
    const badgeLabel = product.isNew
      ? 'New Arrival'
      : isDiamond
        ? 'Natural'
        : product.availability === 'Ready to Ship'
          ? 'Ready To Gift'
          : 'Made To Order';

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
            {badgeLabel}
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
  };

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-[1440px] px-6 pt-8 pb-24 lg:px-10">
        {/* Clean Unboxed Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-[11px] text-[#525C64]">
          <Link href="/" className="underline underline-offset-4 hover:text-[#0F3D2E]">
            Home
          </Link>
          <span className="mx-1.5">/</span>
          <Link href="/collections" className="underline underline-offset-4 hover:text-[#0F3D2E]">
            Collections
          </Link>
          <span className="mx-1.5">/</span>
          <span className="text-[#111820]">{pageTitle}</span>
        </nav>

        {/* Elevated Editorial Title + Clean Metadata */}
        <div className="mt-8 flex flex-col justify-between gap-6 border-b border-[#E2E6E4] pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p
              className={`text-[10px] font-medium uppercase tracking-[0.2em] ${
                isVault ? 'text-[#0B1F3A]' : 'text-[#0F3D2E]'
              }`}
            >
              {activeCollection ? `${activeCollection.group} · ${filtered.length} pieces` : `ZAYNAH Archive · ${filtered.length} pieces`}
            </p>
            <h1 className="mt-2 font-serif text-4xl font-normal text-[#111820] lg:text-5xl text-balance">
              {pageTitle}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#525C64]">{pageDesc}</p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-medium uppercase tracking-[0.12em]">
            {PRIMARY_COLLECTIONS.map((col) => {
              const active = activeCollection?.slug === col.slug;
              return (
                <Link
                  key={col.slug}
                  href={`/collections/${col.slug}`}
                  data-active={active}
                  className={`lux-underline whitespace-nowrap shrink-0 ${
                    active ? (col.slug === 'loose-natural-diamonds' ? 'text-[#0B1F3A]' : 'text-[#0F3D2E]') : 'text-[#525C64] hover:text-[#111820]'
                  }`}
                >
                  {col.label}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Big & Bold Editorial Wearing Story Banner */}
        {!activeCollection ? (
          <section className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                slug: 'bridal',
                label: 'Bridal',
                eyebrow: 'Worn Close, Daily',
                headline: 'Quiet vows, architectural form.',
                image: '/assets/aistudio/7_5a8971a4.jpeg',
                alt: 'Model wearing platinum diamond solitaire ring and diamond studs',
                tint: 'from-[#0F3D2E]/88',
              },
              {
                slug: 'fine-jewelry',
                label: 'Fine Jewelry',
                eyebrow: 'Everyday Gold',
                headline: 'Solid links made to live in.',
                image: '/assets/aistudio/2_bd03738c.jpeg',
                alt: 'Model wearing bold solid 18k gold link chain and hoops',
                tint: 'from-[#111820]/88',
              },
              {
                slug: 'loose-natural-diamonds',
                label: 'Loose Natural Diamonds',
                eyebrow: 'The Diamond Vault',
                headline: 'Rare natural stones, chosen first.',
                image: '/assets/aistudio/5_d404d921.jpeg',
                alt: 'Editorial portrait in burgundy tailoring for ZAYNAH Diamond Vault',
                tint: 'from-[#0B1F3A]/88',
              },
            ].map((card) => (
              <Link
                key={card.slug}
                href={`/collections/${card.slug}`}
                className="group relative flex aspect-[3/4] items-end overflow-hidden bg-[#F4F6F5]"
              >
                <img
                  src={card.image}
                  alt={card.alt}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 bg-gradient-to-t ${card.tint} via-transparent to-transparent`}
                />
                <div className="relative z-10 p-7 text-white">
                  <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#E6D6B8]">
                    {card.eyebrow} · {card.label}
                  </p>
                  <h2 className="mt-1.5 font-serif text-3xl font-normal leading-tight text-white">
                    {card.headline}
                  </h2>
                  <span className="mt-4 inline-flex items-center gap-1.5 border-b border-[#E6D6B8] pb-0.5 text-[11px] font-medium uppercase tracking-[0.14em] text-white">
                    Explore {card.label} <ArrowRight className="h-3 w-3" strokeWidth={1.5} />
                  </span>
                </div>
              </Link>
            ))}
          </section>
        ) : (
          <section
            className={`mt-10 grid grid-cols-1 overflow-hidden text-white lg:grid-cols-12 ${
              story.theme === 'midnight' ? 'bg-[#0B1F3A]' : 'bg-[#0F3D2E]'
            }`}
          >
            <div
              className={`relative min-h-[420px] overflow-hidden lg:col-span-7 lg:min-h-[560px] ${
                story.layout === 'image-right' ? 'lg:order-2' : ''
              }`}
            >
              <img
                src={story.image}
                alt={story.alt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-top"
              />
            </div>
            <div
              className={`flex flex-col justify-center p-8 lg:col-span-5 lg:p-14 ${
                story.layout === 'image-right' ? 'lg:order-1' : ''
              }`}
            >
              <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#E6D6B8]">
                {story.eyebrow}
              </p>
              <h2 className="mt-3 font-serif text-3xl font-normal leading-[1.08] text-white lg:text-[42px] text-balance">
                {story.headline}
              </h2>
              <p className="mt-4 text-[14px] leading-relaxed text-white/82">
                {story.story}
              </p>
              <p className="mt-5 border-t border-white/15 pt-4 text-[11px] tracking-[0.04em] text-[#E6D6B8]">
                {story.wornNote}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-6">
                <Link
                  href={story.ctaHref}
                  className={`bg-white px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] transition-colors hover:bg-[#EEF3F1] ${
                    story.theme === 'midnight' ? 'text-[#0B1F3A]' : 'text-[#0F3D2E]'
                  }`}
                >
                  {story.ctaLabel}
                </Link>
                {story.secondaryLabel && story.secondaryHref && (
                  <Link
                    href={story.secondaryHref}
                    className="border-b border-[#E6D6B8] pb-0.5 text-[11px] font-medium uppercase tracking-[0.14em] text-white transition-opacity hover:opacity-80"
                  >
                    {story.secondaryLabel}
                  </Link>
                )}
              </div>
            </div>
          </section>
        )}

        {/* Filter Pill + Grid Density Toggle Row */}
        <div className="mt-10 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setFilterOpen((v) => !v)}
            className={`rounded-full border px-6 py-2 text-[12px] font-medium transition-colors ${
              filterOpen
                ? 'border-[#0F3D2E] bg-[#0F3D2E] text-white'
                : 'border-[#0F3D2E] bg-white text-[#0F3D2E] hover:bg-[#0F3D2E] hover:text-white'
            }`}
          >
            {filterOpen ? 'Hide Filters' : 'Filter'}
          </button>

          <div className="flex items-center gap-1 rounded-full border border-[#0B1F3A] p-1">
            <button
              type="button"
              aria-label="Four column grid"
              onClick={() => setDensity('4col')}
              className={`flex h-7 w-7 items-center justify-center rounded-full transition-colors ${
                density === '4col' ? 'bg-[#0B1F3A] text-white' : 'text-[#0B1F3A]'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              aria-label="Two column grid"
              onClick={() => setDensity('2col')}
              className={`flex h-7 w-7 items-center justify-center rounded-full transition-colors ${
                density === '2col' ? 'bg-[#0B1F3A] text-white' : 'text-[#0B1F3A]'
              }`}
            >
              <Grid2X2 className="h-3.5 w-3.5" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* Expandable Pure-White Filter Panel */}
        {filterOpen && (
          <div className="mt-5 grid grid-cols-1 gap-4 border-y border-[#E2E6E4] bg-[#F8FAF9] px-5 py-5 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="mb-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[#0F3D2E]">
                Collection
              </div>
              <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs">
                <Link href="/collections" className="underline-offset-4 hover:underline text-[#111820]">
                  All
                </Link>
                {PRIMARY_COLLECTIONS.map((col) => (
                  <Link
                    key={col.slug}
                    href={`/collections/${col.slug}`}
                    className={`underline-offset-4 hover:underline ${
                      activeCollection?.slug === col.slug ? 'font-semibold text-[#0F3D2E] underline' : 'text-[#111820]'
                    }`}
                  >
                    {col.label}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="flt-ship" className="mb-1.5 block text-[10px] font-medium uppercase tracking-[0.14em] text-[#0F3D2E]">
                Delivery Timeline
              </label>
              <select
                id="flt-ship"
                value={shipFilter}
                onChange={(e) => {
                  setShipFilter(e.target.value as 'all' | JewelryProduct['shipWindow']);
                  setPage(1);
                }}
                className="w-full border border-[#D4DAD7] bg-white px-3 py-2 text-xs text-[#111820] focus:border-[#0F3D2E] focus:outline-none"
              >
                <option value="all">All Timelines</option>
                <option value="Ships in Under 5 Days">Ships in Under 5 Days</option>
                <option value="Made in 2–3 Weeks">Made in 2–3 Weeks</option>
                <option value="Bespoke · 6–8 Weeks">Bespoke · 6–8 Weeks</option>
              </select>
            </div>

            <div>
              <label htmlFor="flt-metal" className="mb-1.5 block text-[10px] font-medium uppercase tracking-[0.14em] text-[#0F3D2E]">
                Metal Finish
              </label>
              <select
                id="flt-metal"
                value={metalFilter}
                onChange={(e) => {
                  setMetalFilter(e.target.value as 'all' | MetalId);
                  setPage(1);
                }}
                className="w-full border border-[#D4DAD7] bg-white px-3 py-2 text-xs text-[#111820] focus:border-[#0F3D2E] focus:outline-none"
              >
                <option value="all">All Metals</option>
                {METALS.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="flt-sort" className="mb-1.5 block text-[10px] font-medium uppercase tracking-[0.14em] text-[#0F3D2E]">
                Sort By
              </label>
              <select
                id="flt-sort"
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value as 'featured' | 'price-asc' | 'price-desc');
                  setPage(1);
                }}
                className="w-full border border-[#D4DAD7] bg-white px-3 py-2 text-xs text-[#111820] focus:border-[#0F3D2E] focus:outline-none"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        )}

        {/* Product Grid */}
        <div className="mt-10">
          {pageItems.length === 0 ? (
            <div className="py-16 text-center">
              <p className="font-serif text-2xl text-[#111820]">No pieces match these filters</p>
              <button
                type="button"
                onClick={() => {
                  setMetalFilter('all');
                  setShipFilter('all');
                  setPage(1);
                }}
                className="mt-4 rounded-full border border-[#0F3D2E] px-6 py-2 text-xs font-medium text-[#0F3D2E] hover:bg-[#0F3D2E] hover:text-white"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="space-y-16">
              <div
                className={`grid gap-x-6 gap-y-12 ${
                  density === '4col'
                    ? 'grid-cols-2 lg:grid-cols-4'
                    : 'grid-cols-1 sm:grid-cols-2'
                }`}
              >
                {firstBatch.map((product) => renderProductCard(product))}
              </div>

              {/* Mid-Grid Bold Editorial Wearing Story Interstitial */}
              <div className="grid grid-cols-1 overflow-hidden border border-[#E2E6E4] bg-[#F8FAF9] lg:grid-cols-12">
                <div className="relative min-h-[380px] overflow-hidden lg:col-span-6 lg:min-h-[480px]">
                  <img
                    src={story.interstitialImage}
                    alt={story.interstitialAlt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="flex flex-col justify-center p-8 lg:col-span-6 lg:p-16">
                  <p
                    className={`text-[10px] font-medium uppercase tracking-[0.22em] ${
                      story.theme === 'midnight' ? 'text-[#0B1F3A]' : 'text-[#0F3D2E]'
                    }`}
                  >
                    {story.interstitialEyebrow}
                  </p>
                  <h2 className="mt-3 font-serif text-3xl font-normal leading-[1.08] text-[#111820] lg:text-[42px] text-balance">
                    {story.interstitialHeadline}
                  </h2>
                  <p className="mt-4 max-w-md text-[14px] leading-relaxed text-[#525C64]">
                    {story.interstitialStory}
                  </p>
                  <div className="mt-7">
                    <Link
                      href={story.interstitialCtaHref}
                      className={`inline-flex items-center gap-2 border-b pb-1 text-xs font-medium uppercase tracking-[0.14em] transition-opacity hover:opacity-75 ${
                        story.theme === 'midnight'
                          ? 'border-[#0B1F3A] text-[#0B1F3A]'
                          : 'border-[#0F3D2E] text-[#0F3D2E]'
                      }`}
                    >
                      <span>{story.interstitialCtaLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </Link>
                  </div>
                </div>
              </div>

              {secondBatch.length > 0 && (
                <div
                  className={`grid gap-x-6 gap-y-12 ${
                    density === '4col'
                      ? 'grid-cols-2 lg:grid-cols-4'
                      : 'grid-cols-1 sm:grid-cols-2'
                  }`}
                >
                  {secondBatch.map((product) => renderProductCard(product))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Centered Pagination Bar */}
        <div className="mt-16 flex items-center justify-center gap-3 text-xs text-[#111820]">
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => setPage(1)}
            aria-label="First page"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#CBD3CF] text-[#0B1F3A] disabled:opacity-35 hover:border-[#0B1F3A]"
          >
            <ChevronsLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
          </button>
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            aria-label="Previous page"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#CBD3CF] text-[#0B1F3A] disabled:opacity-35 hover:border-[#0B1F3A]"
          >
            <ChevronLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
          </button>
          <span className="px-2 tabular-nums text-[#0B1F3A]">
            {safePage} of {totalPages}
          </span>
          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            aria-label="Next page"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#0B1F3A] text-[#0B1F3A] transition-colors disabled:opacity-35 hover:bg-[#0B1F3A] hover:text-white"
          >
            <ChevronRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </button>
          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => setPage(totalPages)}
            aria-label="Last page"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#0B1F3A] text-[#0B1F3A] transition-colors disabled:opacity-35 hover:bg-[#0B1F3A] hover:text-white"
          >
            <ChevronsRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </button>
        </div>

        {/* Recently Viewed Section */}
        <section className="mt-20 border-t border-[#0F3D2E] pt-12">
          <h2 className="mb-10 text-center font-serif text-3xl font-normal text-[#111820]">
            Recently viewed
          </h2>
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {(recentlyViewed.length > 0 ? recentlyViewed : products.slice(0, 4)).map((item) => (
              <Link
                key={item.id}
                href={`/products/${item.slug}`}
                className="group text-center"
              >
                <div className="relative aspect-square w-full overflow-hidden bg-[#F4F6F5]">
                  <span className="absolute top-3 left-3 z-10 bg-white/95 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.08em] text-[#0F3D2E]">
                    {item.availability === 'Ready to Ship' ? 'Ready To Gift' : 'Ready To Ship'}
                  </span>
                  <img
                    src={item.image}
                    alt={item.alt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <div className="mt-3.5 text-[11px] font-medium uppercase tracking-[0.06em] text-[#111820] group-hover:text-[#0F3D2E]">
                  {item.title}
                </div>
                <div className="mt-1 text-xs text-[#525C64] tabular-nums">
                  {formatCurrency(item.price)}
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
