'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ChevronRight } from 'lucide-react';
import {
  LOOSE_DIAMOND_VAULT_CARDS,
  PRIMARY_COLLECTIONS,
  SHOP_BY_STYLE_LINKS,
  formatCurrency,
  type JewelryProduct,
  type JournalStory,
} from '@/lib/catalog';
import {
  MODEL_LOOKBOOK_CAMPAIGN,
  MODEL_LOOKBOOK_PRIMARY,
} from '@/lib/guides';
import { useStore } from '@/lib/store-context';

interface HomeEditorialProps {
  products: JewelryProduct[];
  stories: JournalStory[];
}

export default function HomeEditorial({ products }: HomeEditorialProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const router = useRouter();
  const { setAppointmentOpen, setRingConfig } = useStore();
  const [giftOffset, setGiftOffset] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from('.zaynah-hero-copy', {
        y: 18,
        opacity: 0,
        duration: 0.85,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.utils.toArray<HTMLElement>('.zaynah-reveal').forEach((el) => {
        gsap.from(el, {
          y: 22,
          opacity: 0,
          duration: 0.75,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const giftPool = products.filter(
    (p) => p.collection === 'Fine Jewelry' || p.collection === 'Bridal'
  );
  const visibleGifts =
    giftPool.length > 0
      ? Array.from({ length: Math.min(4, giftPool.length) }, (_, idx) => {
          return giftPool[(giftOffset + idx) % giftPool.length];
        })
      : [];

  return (
    <main ref={rootRef} className="bg-white">
      {/* 1. Opening Campaign Hero with Midnight Blue Scrim */}
      <section className="relative flex min-h-[74vh] items-end overflow-hidden bg-[#0B1F3A] lg:min-h-[82vh]">
        <img
          src="/images/eastwest-bezel.jpg"
          alt="ZAYNAH East-West oval diamond bezel engagement ring"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/85 via-[#0B1F3A]/30 to-[#0F3D2E]/10"
        />
        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col items-start px-6 pb-16 pt-28 lg:px-10 lg:pb-24">
          <p className="zaynah-hero-copy text-[11px] font-medium uppercase tracking-[0.26em] text-[#E6D6B8]">
            Bridal · Fine Jewelry · Loose Natural Diamonds
          </p>
          <h1 className="zaynah-hero-copy mt-3 max-w-2xl font-serif text-[clamp(2.75rem,5.4vw,4.75rem)] font-normal leading-[1.03] text-white text-balance">
            Sculpted simplicity for every chapter.
          </h1>
          <p className="zaynah-hero-copy mt-4 max-w-lg text-[15px] leading-relaxed text-white/85">
            Architectural engagement rings, everyday 18k gold icons, and certified natural diamonds selected by hand in Antwerp and New York.
          </p>
          <div className="zaynah-hero-copy mt-8 flex flex-wrap items-center gap-6">
            <Link
              href="/collections/bridal"
              className="bg-white px-8 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#0F3D2E] transition-colors hover:bg-[#EEF3F1]"
            >
              Shop Bridal
            </Link>
            <Link
              href="/collections/loose-natural-diamonds"
              className="border-b border-[#E6D6B8] pb-1 text-xs font-medium uppercase tracking-[0.16em] text-white transition-opacity hover:opacity-80"
            >
              Explore Loose Diamonds
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Midnight Dark Blue Bespoke Split (matches screenshot hme_32e232c1.PNG, elevated in #0B1F3A) */}
      <section className="zaynah-reveal mx-auto max-w-[1440px] px-6 pt-16 pb-20 lg:px-10">
        <div className="grid grid-cols-1 items-stretch overflow-hidden bg-[#0B1F3A] text-white md:grid-cols-12">
          <div className="flex flex-col justify-center px-8 py-16 md:col-span-6 lg:px-14 lg:py-24">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#E6D6B8]">
              Bespoke Atelier
            </p>
            <h2 className="mt-3 font-serif text-4xl font-normal leading-[1.1] text-white lg:text-5xl text-balance">
              Looking for something bespoke?
            </h2>
            <p className="mt-4 max-w-md text-[14px] leading-relaxed text-white/75">
              Work one-on-one with our New York gemologists or configure settings, finishes, two-tone prongs, and laser engraving live in 3D.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => setAppointmentOpen(true)}
                className="bg-[#0F3D2E] px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#164F3C]"
              >
                Book Design Appointment
              </button>
              <Link
                href="/designer"
                className="inline-flex items-center gap-1.5 border-b border-white/70 pb-0.5 text-xs uppercase tracking-[0.14em] text-white transition-opacity hover:opacity-80"
              >
                <span>Open 3D Ring Designer</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </Link>
            </div>
          </div>
          <div className="min-h-[300px] bg-[#EEF2F7] md:col-span-6">
            <img
              src="/images/diamond-vault.jpg"
              alt="Three loose natural step-cut diamonds resting on folded gemologist paper"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 3. Shop By Style — Elevated Editorial Index */}
      <section className="zaynah-reveal mx-auto max-w-[1440px] px-6 pb-20 lg:px-10">
        <div className="flex items-end justify-between border-b border-[#0F3D2E] pb-4">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#0F3D2E]">
              Silhouettes
            </p>
            <h2 className="mt-1 font-serif text-3xl font-normal text-[#111820] lg:text-4xl">
              Shop by style
            </h2>
          </div>
          <Link
            href="/collections/bridal"
            className="lux-underline text-xs font-medium uppercase tracking-[0.14em] text-[#0F3D2E]"
          >
            Shop All Rings
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-x-8 gap-y-6 pt-8 sm:grid-cols-4">
          {SHOP_BY_STYLE_LINKS.map((item, index) => (
            <Link
              key={item.label}
              href={item.href}
              className="group flex items-baseline gap-3 border-b border-[#E2E6E4] pb-3 transition-colors hover:border-[#0F3D2E]"
            >
              <span className="text-[11px] text-[#0F3D2E]/70 tabular-nums">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="font-serif text-xl text-[#111820] transition-colors group-hover:text-[#0F3D2E]">
                {item.label}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 3B. Bold Asymmetric Bridal Story Diptych (7_5a8971a4.jpeg + 4_a8f56cc8.jpeg) */}
      <section className="zaynah-reveal mx-auto max-w-[1440px] px-6 pb-24 lg:px-10">
        <div className="grid grid-cols-1 overflow-hidden lg:grid-cols-12">
          <Link
            href="/products/lenox-emerald-solitaire"
            className="group relative min-h-[480px] overflow-hidden bg-[#F4F6F5] lg:col-span-7 lg:min-h-[680px]"
          >
            <img
              src="/assets/aistudio/7_5a8971a4.jpeg"
              alt="Model wearing platinum diamond solitaire engagement ring and cushion diamond stud earrings"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-top transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/65 via-transparent to-transparent"
            />
            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4 text-white lg:bottom-8 lg:left-8 lg:right-8">
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#E6D6B8]">
                  As Worn · Bridal Story
                </p>
                <p className="mt-1 font-serif text-2xl font-normal lg:text-3xl">
                  Lenox Emerald Solitaire &amp; Bezel Studs
                </p>
              </div>
              <span className="hidden border-b border-white/80 pb-0.5 text-[10px] font-medium uppercase tracking-[0.16em] whitespace-nowrap sm:inline-block">
                View Piece
              </span>
            </div>
          </Link>

          <div className="flex flex-col justify-between bg-[#0F3D2E] p-8 text-white lg:col-span-5 lg:p-12">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#E6D6B8]">
                How People Wear ZAYNAH
              </p>
              <h2 className="mt-3 font-serif text-4xl font-normal leading-[1.06] text-white lg:text-[46px] text-balance">
                Worn close, never taken off.
              </h2>
              <p className="mt-4 text-[14px] leading-relaxed text-white/80">
                Engineered low to the hand for effortless everyday permanence — from vows and candlelit rehearsal dinners to quiet Sunday mornings.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-6">
                <Link
                  href="/collections/bridal"
                  className="bg-white px-6 py-3 text-xs font-medium uppercase tracking-[0.15em] text-[#0F3D2E] transition-colors hover:bg-[#EEF3F1]"
                >
                  Shop Bridal
                </Link>
                <Link
                  href="/guides/ring-sizing-guide"
                  className="border-b border-[#E6D6B8] pb-0.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#E6D6B8] transition-opacity hover:opacity-80"
                >
                  Sizing Guide
                </Link>
              </div>
            </div>

            <Link
              href="/collections/bridal"
              className="group mt-10 flex items-center gap-5 border-t border-white/15 pt-6"
            >
              <div className="h-28 w-24 shrink-0 overflow-hidden bg-white/10">
                <img
                  src="/assets/aistudio/4_a8f56cc8.jpeg"
                  alt="Editorial polaroid portrait of model wearing delicate pearl drop earrings"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.05]"
                />
              </div>
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#E6D6B8]">
                  After Dark Edit
                </p>
                <p className="mt-1 font-serif text-xl text-white">
                  Evening quiet &amp; luminous pearl drops
                </p>
                <span className="mt-2 inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.14em] text-white/80 group-hover:text-white">
                  Explore Bridal <ArrowRight className="h-3 w-3" strokeWidth={1.5} />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Shop The Diamond Vault — Midnight Blue Collector Grid */}
      <section className="zaynah-reveal mx-auto max-w-[1440px] px-6 pb-24 lg:px-10">
        <div className="mb-10 flex items-end justify-between border-b border-[#E2E6E4] pb-4">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#0B1F3A]">
              Loose Natural Diamonds
            </p>
            <h2 className="mt-1 font-serif text-3xl font-normal text-[#111820] lg:text-4xl">
              The Diamond Vault
            </h2>
          </div>
          <Link
            href="/collections/loose-natural-diamonds"
            className="lux-underline text-xs font-medium uppercase tracking-[0.14em] text-[#0B1F3A]"
          >
            Shop All Diamonds
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {LOOSE_DIAMOND_VAULT_CARDS.map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => {
                if (card.preset) {
                  setRingConfig((prev) => ({ ...prev, ...card.preset }));
                }
                router.push('/designer');
              }}
              className="group flex flex-col text-center"
            >
              {card.isSignatureSetting ? (
                <div className="relative flex aspect-square w-full flex-col items-center justify-between border border-[#0B1F3A]/20 bg-white p-4 transition-colors group-hover:border-[#0B1F3A]">
                  <div className="flex h-full w-full flex-col items-center justify-between border border-[#E2E6E4] p-5">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#0B1F3A]">
                      Custom Mounting
                    </span>
                    <div className="font-serif text-2xl italic leading-tight tracking-[0.04em] text-[#0B1F3A] sm:text-3xl">
                      Signature
                      <br />
                      Setting
                    </div>
                    <div className="flex w-full items-center gap-3">
                      <span className="text-[10px] uppercase tracking-[0.36em] text-[#0F3D2E]">
                        ZAYNAH
                      </span>
                      <span className="h-px flex-1 bg-[#B39359]" />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="relative aspect-square w-full overflow-hidden bg-[#F4F6F5]">
                  {card.originBadge && (
                    <span className="absolute top-3 left-3 z-10 bg-[#0B1F3A] px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.1em] text-white">
                      {card.originBadge}
                    </span>
                  )}
                  <img
                    src={card.image || '/images/diamond-vault.jpg'}
                    alt={card.alt || card.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-x-0 bottom-0 translate-y-full bg-[#0B1F3A]/92 py-2.5 text-[10px] font-medium uppercase tracking-[0.16em] text-white transition-transform duration-300 group-hover:translate-y-0">
                    Pair in 3D Designer
                  </div>
                </div>
              )}

              <div className="mt-4 text-[11px] font-medium uppercase tracking-[0.06em] text-[#111820] group-hover:text-[#0B1F3A]">
                {card.title}
              </div>
              <div className="mt-1 text-xs text-[#525C64] tabular-nums">
                {formatCurrency(card.price)}
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 4B. Reinstated Lookbook Grid 1 — As Worn (Bridal & Signature Pieces) */}
      <section className="zaynah-reveal mx-auto max-w-[1440px] px-6 pb-24 lg:px-10">
        <div className="mb-10 flex items-end justify-between border-b border-[#0F3D2E] pb-4">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#0F3D2E]">
              Editorial Lookbook
            </p>
            <h2 className="mt-1 font-serif text-3xl font-normal text-[#111820] lg:text-4xl">
              As worn · bridal &amp; signature pieces
            </h2>
          </div>
          <Link
            href="/collections/fine-jewelry"
            className="lux-underline text-xs font-medium uppercase tracking-[0.14em] text-[#0F3D2E]"
          >
            Shop The Edit
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {MODEL_LOOKBOOK_PRIMARY.map((look) => {
            const isNavy = look.accent === 'midnight';
            return (
              <Link key={look.id} href={look.href} className="group flex flex-col">
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F4F6F5]">
                  <img
                    src={look.image}
                    alt={look.alt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div
                    className={`absolute inset-x-0 bottom-0 translate-y-full py-2.5 text-center text-[10px] font-medium uppercase tracking-[0.16em] text-white transition-transform duration-300 group-hover:translate-y-0 ${
                      isNavy ? 'bg-[#0B1F3A]/92' : 'bg-[#0F3D2E]/92'
                    }`}
                  >
                    {look.pieceLabel}
                  </div>
                </div>
                <div className="mt-4 border-t border-[#E2E6E4] pt-3.5 transition-colors group-hover:border-[#0F3D2E]">
                  <h3 className="font-serif text-2xl font-normal text-[#111820] group-hover:text-[#0F3D2E]">
                    {look.name}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#525C64]">
                    {look.caption}
                  </p>
                  <span
                    className={`mt-2.5 inline-block border-b pb-0.5 text-[10px] font-medium uppercase tracking-[0.14em] ${
                      isNavy
                        ? 'border-[#0B1F3A] text-[#0B1F3A]'
                        : 'border-[#0F3D2E] text-[#0F3D2E]'
                    }`}
                  >
                    {look.pieceLabel}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 5. The Perfect Gift Horizontal Showcase */}
      <section className="zaynah-reveal mx-auto max-w-[1440px] px-6 pb-24 lg:px-10">
        <div className="mb-10 flex items-end justify-between border-b border-[#E2E6E4] pb-4">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#0F3D2E]">
              Fine Jewelry &amp; Icons
            </p>
            <h2 className="mt-1 font-serif text-3xl font-normal text-[#111820] lg:text-4xl">
              The perfect gift
            </h2>
          </div>
          <Link
            href="/collections/fine-jewelry"
            className="lux-underline text-xs font-medium uppercase tracking-[0.14em] text-[#0F3D2E]"
          >
            Shop All Fine Jewelry
          </Link>
        </div>

        <div className="relative">
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {visibleGifts.map((product) => (
              <Link
                key={`${product.id}-${giftOffset}`}
                href={`/products/${product.slug}`}
                className="group flex flex-col text-center"
              >
                <div className="relative aspect-square w-full overflow-hidden bg-[#F4F6F5]">
                  <span className="absolute top-3 left-3 z-10 bg-white/95 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.08em] text-[#0F3D2E]">
                    {product.availability === 'Ready to Ship' ? 'Ready To Gift' : 'Made To Order'}
                  </span>
                  <img
                    src={product.image}
                    alt={product.alt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-x-0 bottom-0 translate-y-full bg-[#0F3D2E]/92 py-2.5 text-[10px] font-medium uppercase tracking-[0.16em] text-white transition-transform duration-300 group-hover:translate-y-0">
                    View Details
                  </div>
                </div>
                <h3 className="mt-4 text-[11px] font-medium uppercase tracking-[0.06em] text-[#111820] group-hover:text-[#0F3D2E]">
                  {product.title}
                </h3>
                <div className="mt-1 text-xs text-[#525C64] tabular-nums">
                  {formatCurrency(product.price)}
                </div>
              </Link>
            ))}
          </div>

          <button
            type="button"
            aria-label="Next gift selections"
            onClick={() => setGiftOffset((prev) => (prev + 1) % Math.max(1, giftPool.length))}
            className="absolute top-[38%] -right-4 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#0F3D2E] text-white shadow-md transition-colors hover:bg-[#164F3C] lg:flex"
          >
            <ChevronRight className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>
      </section>

      {/* 5B. Bold Showcase 2 — Full-Bleed Edge-to-Edge Midnight Blue Story (6_2b4e56ca.jpeg) */}
      <section className="zaynah-reveal grid w-full grid-cols-1 overflow-hidden bg-[#0B1F3A] text-white lg:grid-cols-12">
        <div className="relative min-h-[500px] overflow-hidden lg:col-span-6 lg:min-h-[680px]">
          <img
            src="/assets/aistudio/6_2b4e56ca.jpeg"
            alt="Sun-kissed model on terracotta tennis court wearing gold huggie earrings and diamond tennis bracelet"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-top"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/50 via-transparent to-transparent lg:hidden"
          />
        </div>
        <div className="flex flex-col justify-center px-8 py-16 lg:col-span-6 lg:px-20 lg:py-24">
          <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#E6D6B8]">
            Campaign Feature · Ready To Gift
          </p>
          <h2 className="mt-4 max-w-xl font-serif text-[clamp(2.5rem,4.4vw,4rem)] font-normal leading-[1.04] text-white text-balance">
            Sun, sweat &amp; solid recycled gold.
          </h2>
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-white/80">
            Real jewelry belongs in motion. Our low-profile gold huggies and fluid diamond tennis strands are engineered with solid clasps and durable 18k alloys to move from clay courts and salt air straight to dinner.
          </p>
          <p className="mt-4 text-xs uppercase tracking-[0.14em] text-[#E6D6B8]">
            Ships in under 5 days · Lifetime care included
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-6">
            <Link
              href="/collections/ready-to-ship"
              className="bg-white px-8 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#0B1F3A] transition-colors hover:bg-[#EEF2F7]"
            >
              Shop Ready To Gift
            </Link>
            <Link
              href="/guides/jewelry-care-and-engraving"
              className="border-b border-[#E6D6B8] pb-1 text-xs font-medium uppercase tracking-[0.14em] text-white transition-opacity hover:opacity-80"
            >
              Care &amp; Cleaning Guide
            </Link>
          </div>
        </div>
      </section>

      {/* 5C. Reinstated Lookbook Grid 2 — ZAYNAH In Motion */}
      <section className="zaynah-reveal bg-[#F8FAF9] py-20 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
          <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[#0B1F3A] pb-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#0B1F3A]">
                Campaign Portraits
              </p>
              <h2 className="mt-1 font-serif text-3xl font-normal text-[#111820] lg:text-4xl">
                ZAYNAH in motion
              </h2>
            </div>
            <Link
              href="/guides"
              className="lux-underline text-xs font-medium uppercase tracking-[0.14em] text-[#0B1F3A]"
            >
              Read Our Product Guides
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {MODEL_LOOKBOOK_CAMPAIGN.map((look) => {
              const isNavy = look.accent === 'midnight';
              return (
                <Link key={look.id} href={look.href} className="group flex flex-col">
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#EEF2F7]">
                    <img
                      src={look.image}
                      alt={look.alt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <div
                      className={`absolute inset-x-0 bottom-0 translate-y-full py-2.5 text-center text-[10px] font-medium uppercase tracking-[0.16em] text-white transition-transform duration-300 group-hover:translate-y-0 ${
                        isNavy ? 'bg-[#0B1F3A]/92' : 'bg-[#0F3D2E]/92'
                      }`}
                    >
                      {look.pieceLabel}
                    </div>
                  </div>
                  <div className="mt-4">
                    <div
                      className={`text-[10px] font-medium uppercase tracking-[0.16em] ${
                        isNavy ? 'text-[#0B1F3A]' : 'text-[#0F3D2E]'
                      }`}
                    >
                      {look.name}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#525C64]">
                      {look.caption}
                    </p>
                    <span className="mt-2.5 inline-block border-b border-[#111820]/40 pb-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[#111820] group-hover:border-[#0B1F3A] group-hover:text-[#0B1F3A]">
                      {look.pieceLabel}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <div className="pt-20 lg:pt-24" />

      {/* 6. Deep Forest Green Editorial Maison Story Split */}
      <section id="about-us" className="zaynah-reveal mx-auto max-w-[1440px] px-6 pb-24 lg:px-10">
        <div className="grid grid-cols-1 items-stretch overflow-hidden bg-[#0F3D2E] text-white lg:grid-cols-12">
          <div className="min-h-[380px] lg:col-span-7">
            <img
              src="/images/pinky-signet.jpg"
              alt="Hand wearing sculpted gold ring with champagne diamond"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-center px-8 py-16 lg:col-span-5 lg:px-14">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#E6D6B8]">
              About ZAYNAH
            </p>
            <h2 className="mt-3 font-serif text-3xl font-normal leading-snug text-white lg:text-4xl text-balance">
              Born to create a deeper meaning behind the jewelry we wear every day.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/80">
              Every piece is cast in solid recycled 18k gold or platinum in New York City and finished by hand for enduring calm and everyday permanence.
            </p>
            <div className="mt-7 grid grid-cols-1 gap-3 border-t border-white/15 pt-5 text-xs text-white/85">
              <div>Certified natural Antwerp &amp; Botswana diamond provenance</div>
              <div>Low-profile architectural settings built for daily wear</div>
              <div>Complimentary inner-band and diamond girdle laser engraving</div>
            </div>
            <div className="mt-8">
              <button
                type="button"
                onClick={() => setAppointmentOpen(true)}
                className="bg-white px-7 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#0F3D2E] transition-colors hover:bg-[#EEF3F1]"
              >
                Visit Our SoHo Showroom
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Explore Our Three Primary Collections */}
      <section className="zaynah-reveal mx-auto max-w-[1440px] px-6 pb-24 lg:px-10">
        <div className="mb-10 flex items-end justify-between border-b border-[#E2E6E4] pb-4">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#0B1F3A]">
              Curated Archive
            </p>
            <h2 className="mt-1 font-serif text-3xl font-normal text-[#111820] lg:text-4xl">
              Explore collections
            </h2>
          </div>
          <Link
            href="/collections"
            className="lux-underline text-xs font-medium uppercase tracking-[0.14em] text-[#111820]"
          >
            View All
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {PRIMARY_COLLECTIONS.map((col, idx) => {
            const isNavy = idx === 2;
            return (
              <Link
                key={col.slug}
                href={`/collections/${col.slug}`}
                className="group flex flex-col"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#F4F6F5]">
                  <img
                    src={col.image}
                    alt={col.alt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <div className="mt-4 border-t border-[#E2E6E4] pt-4 transition-colors group-hover:border-[#0F3D2E]">
                  <div
                    className={`text-[10px] font-medium uppercase tracking-[0.18em] ${
                      isNavy ? 'text-[#0B1F3A]' : 'text-[#0F3D2E]'
                    }`}
                  >
                    {col.eyebrow}
                  </div>
                  <h3 className="mt-1 font-serif text-3xl font-normal text-[#111820]">
                    {col.label}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#525C64]">
                    {col.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}
