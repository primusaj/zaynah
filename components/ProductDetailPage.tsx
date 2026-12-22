'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Check,
  ChevronDown,
  ShieldCheck,
  Sparkles,
  Truck,
} from 'lucide-react';
import {
  METALS,
  RING_SIZES,
  formatCurrency,
  type JewelryProduct,
  type MetalId,
} from '@/lib/catalog';
import {
  MODEL_LOOKBOOK_CAMPAIGN,
  MODEL_LOOKBOOK_PRIMARY,
  PRODUCT_GUIDES,
  type ProductFaq,
} from '@/lib/guides';
import { useStore } from '@/lib/store-context';

interface ProductDetailPageProps {
  product: JewelryProduct;
  similarProducts: JewelryProduct[];
  faqs: ProductFaq[];
}

interface GalleryFrame {
  id: string;
  src: string;
  alt: string;
  label: string;
  isPortrait?: boolean;
}

function getModelFramesForProduct(product: JewelryProduct): GalleryFrame[] {
  const isDiamond = product.collection === 'Loose Natural Diamonds';
  const isBridal = product.collection === 'Bridal';

  if (product.slug === 'lenox-emerald-solitaire') {
    return [
      {
        id: 'model-primary',
        src: MODEL_LOOKBOOK_PRIMARY[0].image,
        alt: MODEL_LOOKBOOK_PRIMARY[0].alt,
        label: 'As Worn',
        isPortrait: true,
      },
      {
        id: 'model-editorial',
        src: MODEL_LOOKBOOK_PRIMARY[3].image,
        alt: MODEL_LOOKBOOK_PRIMARY[3].alt,
        label: 'Bridal Study',
        isPortrait: true,
      },
    ];
  }

  if (product.slug === 'solis-sculptural-drop-hoops') {
    return [
      {
        id: 'model-primary',
        src: MODEL_LOOKBOOK_PRIMARY[1].image,
        alt: MODEL_LOOKBOOK_PRIMARY[1].alt,
        label: 'As Worn',
        isPortrait: true,
      },
      {
        id: 'model-editorial',
        src: MODEL_LOOKBOOK_CAMPAIGN[2].image,
        alt: MODEL_LOOKBOOK_CAMPAIGN[2].alt,
        label: 'Editorial View',
        isPortrait: true,
      },
    ];
  }

  if (isDiamond) {
    return [
      {
        id: 'model-primary',
        src: MODEL_LOOKBOOK_CAMPAIGN[0].image,
        alt: MODEL_LOOKBOOK_CAMPAIGN[0].alt,
        label: 'Atelier Campaign',
        isPortrait: true,
      },
      {
        id: 'model-editorial',
        src: MODEL_LOOKBOOK_PRIMARY[0].image,
        alt: MODEL_LOOKBOOK_PRIMARY[0].alt,
        label: 'Set Example',
        isPortrait: true,
      },
    ];
  }

  if (isBridal) {
    return [
      {
        id: 'model-primary',
        src: MODEL_LOOKBOOK_PRIMARY[0].image,
        alt: MODEL_LOOKBOOK_PRIMARY[0].alt,
        label: 'As Worn',
        isPortrait: true,
      },
      {
        id: 'model-editorial',
        src: MODEL_LOOKBOOK_PRIMARY[3].image,
        alt: MODEL_LOOKBOOK_PRIMARY[3].alt,
        label: 'Evening Study',
        isPortrait: true,
      },
    ];
  }

  return [
    {
      id: 'model-primary',
      src: MODEL_LOOKBOOK_PRIMARY[2].image,
      alt: MODEL_LOOKBOOK_PRIMARY[2].alt,
      label: 'As Worn',
      isPortrait: true,
    },
    {
      id: 'model-editorial',
      src: MODEL_LOOKBOOK_CAMPAIGN[1].image,
      alt: MODEL_LOOKBOOK_CAMPAIGN[1].alt,
      label: 'Daily Motion',
      isPortrait: true,
    },
  ];
}

export default function ProductDetailPage({
  product,
  similarProducts,
  faqs,
}: ProductDetailPageProps) {
  const router = useRouter();
  const { addReadyToWear, setRingConfig, setAppointmentOpen, recordProductView } = useStore();
  const recordedIdRef = useRef<string | null>(null);

  const isDiamond = product.collection === 'Loose Natural Diamonds';
  const accentText = isDiamond ? 'text-[#0B1F3A]' : 'text-[#0F3D2E]';
  const accentBorder = isDiamond ? 'border-[#0B1F3A]' : 'border-[#0F3D2E]';
  const isRingLike =
    product.category === 'Engagement' ||
    product.category === 'Wedding Bands' ||
    product.category === "Men's Bands" ||
    product.category === 'Pinky Rings' ||
    product.category === 'Rings' ||
    isDiamond;

  const galleryFrames = useMemo<GalleryFrame[]>(() => {
    const modelFrames = getModelFramesForProduct(product);
    return [
      {
        id: 'studio-main',
        src: product.image,
        alt: product.alt,
        label: 'Studio View',
        isPortrait: false,
      },
      ...modelFrames,
    ];
  }, [product]);

  const [activeFrameId, setActiveFrameId] = useState<string>('studio-main');
  const [selectedMetal, setSelectedMetal] = useState<MetalId>(product.defaultMetal);
  const [selectedSize, setSelectedSize] = useState<string>('6');
  const [openFaqIndex, setOpenFaqIndex] = useState<number>(0);
  const [openDetailTab, setOpenDetailTab] = useState<'specs' | 'shipping' | 'ethics' | null>('specs');
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (recordedIdRef.current === product.id) return;
    recordedIdRef.current = product.id;
    queueMicrotask(() => {
      recordProductView(product);
    });
  }, [product, recordProductView]);

  const activeFrame =
    galleryFrames.find((f) => f.id === activeFrameId) ?? galleryFrames[0];
  const selectedMetalObj =
    METALS.find((m) => m.id === selectedMetal) ?? METALS[0];

  function handleAddToBag() {
    addReadyToWear(product, selectedMetal, selectedSize);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1800);
  }

  function handleCustomizeIn3D() {
    setRingConfig((prev) => ({
      ...prev,
      ...(product.customizable ?? {}),
      metalId: selectedMetal,
      prongMetalId: product.customizable?.prongMetalId ?? selectedMetal,
      ringSize: selectedSize,
      engraving: {
        ...prev.engraving,
        ...(product.customizable?.engraving ?? {}),
      },
    }));
    router.push('/designer');
  }

  const badgeLabel = product.isNew
    ? 'New Arrival'
    : isDiamond
      ? 'Natural Certified'
      : product.availability === 'Ready to Ship'
        ? 'Ready To Gift'
        : 'Made To Order';

  return (
    <main className="bg-white">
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
          <Link
            href={`/collections/${
              isDiamond
                ? 'loose-natural-diamonds'
                : product.collection === 'Bridal'
                  ? 'bridal'
                  : 'fine-jewelry'
            }`}
            className="underline underline-offset-4 hover:text-[#0F3D2E]"
          >
            {product.collection}
          </Link>
          <span className="mx-1.5">/</span>
          <span className="text-[#111820]">{product.title}</span>
        </nav>

        {/* Main Product Showcase Split */}
        <section className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Gallery & Editorial Styling */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#F4F6F5] sm:aspect-square lg:aspect-[4/4.2]">
              <span
                className={`absolute top-4 left-4 z-10 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.12em] ${
                  isDiamond
                    ? 'bg-[#0B1F3A] text-white'
                    : 'bg-white/95 text-[#0F3D2E]'
                }`}
              >
                {badgeLabel}
              </span>
              <img
                src={activeFrame.src}
                alt={activeFrame.alt}
                referrerPolicy="no-referrer"
                className={`h-full w-full object-cover transition-opacity duration-300 ${
                  activeFrame.isPortrait ? 'object-top' : 'object-center'
                }`}
              />
            </div>

            <div className="mt-4 grid grid-cols-3 gap-4">
              {galleryFrames.map((frame) => {
                const isActive = frame.id === activeFrame.id;
                return (
                  <button
                    key={frame.id}
                    type="button"
                    onClick={() => setActiveFrameId(frame.id)}
                    className={`group relative overflow-hidden border text-left transition-colors ${
                      isActive ? accentBorder : 'border-[#E2E6E4] hover:border-[#8C9691]'
                    }`}
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[#F4F6F5]">
                      <img
                        src={frame.src}
                        alt={frame.alt}
                        referrerPolicy="no-referrer"
                        className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${
                          frame.isPortrait ? 'object-top' : 'object-center'
                        }`}
                      />
                    </div>
                    <div
                      className={`px-3 py-2 text-[10px] font-medium uppercase tracking-[0.12em] ${
                        isActive ? accentText : 'text-[#525C64]'
                      }`}
                    >
                      {frame.label}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Sticky Purchase & Customization Panel */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <div className={`text-[11px] font-medium uppercase tracking-[0.18em] ${accentText}`}>
                {product.collection}
                <span className="mx-2 text-[#CBD3CF]">·</span>
                {product.availability}
              </div>

              <h1 className="mt-2 font-serif text-4xl font-normal leading-[1.08] text-[#111820] lg:text-[44px] text-balance">
                {product.title}
              </h1>

              <div className="mt-3 flex items-baseline gap-4">
                <span className="text-2xl font-normal text-[#111820] tabular-nums">
                  {formatCurrency(product.price)}
                </span>
                <span className="text-xs text-[#525C64]">{product.shipWindow}</span>
              </div>

              <p className="mt-5 text-[14px] leading-relaxed text-[#525C64]">
                {product.summary}
              </p>

              {/* Metal Selector */}
              <div className="mt-8 border-t border-[#E2E6E4] pt-6">
                <div className="mb-3 flex items-baseline justify-between">
                  <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#111820]">
                    Metal Finish
                  </span>
                  <span className="text-xs text-[#525C64]">{selectedMetalObj.label}</span>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {product.metals.map((metalId) => {
                    const metal = METALS.find((m) => m.id === metalId);
                    if (!metal) return null;
                    const active = selectedMetal === metalId;
                    return (
                      <button
                        key={metalId}
                        type="button"
                        onClick={() => setSelectedMetal(metalId)}
                        className={`inline-flex items-center gap-2 border px-3.5 py-2 text-xs transition-colors ${
                          active
                            ? `${accentBorder} bg-[#F8FAF9] text-[#111820]`
                            : 'border-[#E2E6E4] text-[#525C64] hover:border-[#8C9691]'
                        }`}
                      >
                        <span
                          className="h-3.5 w-3.5 rounded-full border border-black/15"
                          style={{ backgroundColor: metal.hex }}
                        />
                        <span>{metal.shortLabel}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Ring Size + Guide Link */}
              {isRingLike && (
                <div className="mt-6">
                  <div className="mb-2 flex items-center justify-between">
                    <label
                      htmlFor="pdp-full-size"
                      className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#111820]"
                    >
                      {isDiamond ? 'Setting Size (If Mounted)' : 'Ring Size'}
                    </label>
                    <Link
                      href="/guides/ring-sizing-guide"
                      className="text-[11px] underline underline-offset-4 text-[#0F3D2E] hover:opacity-75"
                    >
                      Ring Sizing Guide
                    </Link>
                  </div>
                  <select
                    id="pdp-full-size"
                    value={selectedSize}
                    onChange={(e) => setSelectedSize(e.target.value)}
                    className="w-full border border-[#D4DAD7] bg-white px-4 py-3 text-sm text-[#111820] focus:border-[#0F3D2E] focus:outline-none"
                  >
                    {RING_SIZES.map((sz) => (
                      <option key={sz} value={sz}>
                        US Size {sz}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* Primary CTAs */}
              <div className="mt-8 space-y-3">
                <button
                  type="button"
                  onClick={handleAddToBag}
                  className={`flex w-full items-center justify-center gap-2 py-4 text-xs font-medium uppercase tracking-[0.16em] text-white transition-colors ${
                    isDiamond
                      ? 'bg-[#0B1F3A] hover:bg-[#122E54]'
                      : 'bg-[#0F3D2E] hover:bg-[#164F3C]'
                  }`}
                >
                  {justAdded ? (
                    <>
                      <Check className="h-4 w-4" strokeWidth={1.75} />
                      <span>Added to Bag</span>
                    </>
                  ) : (
                    <span>Add to Bag — {formatCurrency(product.price)}</span>
                  )}
                </button>

                {product.customizable && (
                  <button
                    type="button"
                    onClick={handleCustomizeIn3D}
                    className="flex w-full items-center justify-center gap-2 border border-[#0B1F3A] py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#0B1F3A] transition-colors hover:bg-[#0B1F3A] hover:text-white"
                  >
                    <Sparkles className="h-3.5 w-3.5" strokeWidth={1.5} />
                    <span>Customize in 3D Ring Designer</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setAppointmentOpen(true)}
                  className="flex w-full items-center justify-center gap-2 border border-[#D4DAD7] py-3.5 text-xs font-medium uppercase tracking-[0.14em] text-[#111820] transition-colors hover:border-[#0F3D2E] hover:text-[#0F3D2E]"
                >
                  <Calendar className="h-3.5 w-3.5" strokeWidth={1.5} />
                  <span>Book a Private Viewing</span>
                </button>
              </div>

              {/* Concierge Guarantees */}
              <div className="mt-7 grid grid-cols-1 gap-3 border-y border-[#E2E6E4] py-5 text-xs text-[#525C64]">
                <div className="flex items-center gap-3">
                  <Truck className="h-4 w-4 shrink-0 text-[#0F3D2E]" strokeWidth={1.5} />
                  <span>Complimentary insured express delivery with adult signature required</span>
                </div>
                <div className="flex items-center gap-3">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#0B1F3A]" strokeWidth={1.5} />
                  <span>
                    {isDiamond
                      ? 'Independent GIA grading dossier & verified natural origin'
                      : 'Lifetime craftsmanship warranty & complimentary 90-day resizing'}
                  </span>
                </div>
              </div>

              {/* Expandable Details Accordion */}
              <div className="mt-2 divide-y divide-[#E2E6E4] border-b border-[#E2E6E4]">
                <div>
                  <button
                    type="button"
                    aria-expanded={openDetailTab === 'specs'}
                    onClick={() => setOpenDetailTab((t) => (t === 'specs' ? null : 'specs'))}
                    className="flex w-full items-center justify-between py-4 text-left text-xs font-medium uppercase tracking-[0.14em] text-[#111820]"
                  >
                    <span>Specifications</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        openDetailTab === 'specs' ? 'rotate-180' : ''
                      }`}
                      strokeWidth={1.5}
                    />
                  </button>
                  {openDetailTab === 'specs' && (
                    <ul className="space-y-2 pb-5 text-xs leading-relaxed text-[#525C64]">
                      {product.specs.map((spec) => (
                        <li key={spec}>· {spec}</li>
                      ))}
                      <li>· Crafted in New York City from recycled 18k gold or platinum 950</li>
                    </ul>
                  )}
                </div>

                <div>
                  <button
                    type="button"
                    aria-expanded={openDetailTab === 'shipping'}
                    onClick={() => setOpenDetailTab((t) => (t === 'shipping' ? null : 'shipping'))}
                    className="flex w-full items-center justify-between py-4 text-left text-xs font-medium uppercase tracking-[0.14em] text-[#111820]"
                  >
                    <span>Delivery &amp; Resizing</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        openDetailTab === 'shipping' ? 'rotate-180' : ''
                      }`}
                      strokeWidth={1.5}
                    />
                  </button>
                  {openDetailTab === 'shipping' && (
                    <div className="space-y-2 pb-5 text-xs leading-relaxed text-[#525C64]">
                      <p>
                        Estimated dispatch: <span className="text-[#111820]">{product.shipWindow}</span>.
                      </p>
                      <p>
                        Orders arrive in our Forest Green linen presentation box with full transit insurance. Bridal rings include one complimentary resizing within 90 days.
                      </p>
                    </div>
                  )}
                </div>

                <div>
                  <button
                    type="button"
                    aria-expanded={openDetailTab === 'ethics'}
                    onClick={() => setOpenDetailTab((t) => (t === 'ethics' ? null : 'ethics'))}
                    className="flex w-full items-center justify-between py-4 text-left text-xs font-medium uppercase tracking-[0.14em] text-[#111820]"
                  >
                    <span>Provenance &amp; Engraving</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        openDetailTab === 'ethics' ? 'rotate-180' : ''
                      }`}
                      strokeWidth={1.5}
                    />
                  </button>
                  {openDetailTab === 'ethics' && (
                    <div className="space-y-2 pb-5 text-xs leading-relaxed text-[#525C64]">
                      <p>
                        Every natural diamond is ethically sourced from Antwerp, Botswana, or Canada partners under Kimberley Process verification.
                      </p>
                      <p>
                        <Link
                          href="/guides/jewelry-care-and-engraving"
                          className="underline underline-offset-4 text-[#0F3D2E] hover:opacity-75"
                        >
                          Read our Care &amp; Engraving Guide
                        </Link>{' '}
                        for inner-band and 20µm girdle inscription options.
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Quick Anchor Jump Links */}
              <div className="mt-6 flex flex-wrap items-center gap-6 text-[11px] uppercase tracking-[0.14em] text-[#525C64]">
                <a href="#product-guides" className="lux-underline hover:text-[#0F3D2E]">
                  Product Guides
                </a>
                <a href="#faqs" className="lux-underline hover:text-[#0B1F3A]">
                  FAQs
                </a>
                <a href="#similar-pieces" className="lux-underline hover:text-[#0F3D2E]">
                  Similar Pieces
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Product Guides Strip */}
        <section id="product-guides" className="mt-24 border-t border-[#0F3D2E] pt-14">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#0F3D2E]">
                Atelier Resources
              </p>
              <h2 className="mt-1 font-serif text-3xl font-normal text-[#111820] lg:text-4xl">
                Product guides &amp; education
              </h2>
            </div>
            <Link
              href="/guides"
              className="lux-underline inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-[#0F3D2E]"
            >
              <span>View All Guides</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PRODUCT_GUIDES.map((guide) => {
              const isNavy = guide.accent === 'midnight';
              return (
                <Link
                  key={guide.slug}
                  href={`/guides/${guide.slug}`}
                  className="group flex flex-col border border-[#E2E6E4] bg-white transition-colors hover:border-[#0F3D2E]"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#F4F6F5]">
                    <img
                      src={guide.image}
                      alt={guide.alt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div
                      className={`text-[10px] font-medium uppercase tracking-[0.16em] ${
                        isNavy ? 'text-[#0B1F3A]' : 'text-[#0F3D2E]'
                      }`}
                    >
                      {guide.category} · {guide.readTime}
                    </div>
                    <h3 className="mt-2 font-serif text-xl leading-snug text-[#111820] group-hover:text-[#0F3D2E]">
                      {guide.shortTitle}
                    </h3>
                    <p className="mt-2 flex-1 text-xs leading-relaxed text-[#525C64]">
                      {guide.description}
                    </p>
                    <div className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-[#111820] group-hover:text-[#0F3D2E]">
                      <BookOpen className="h-3.5 w-3.5" strokeWidth={1.5} />
                      <span>Read Guide</span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Section 3: AEO-Optimized FAQs */}
        <section id="faqs" className="mt-24 border-t border-[#0B1F3A] pt-14">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#0B1F3A]">
                Direct Answers
              </p>
              <h2 className="mt-1 font-serif text-3xl font-normal leading-tight text-[#111820] lg:text-4xl">
                Frequently asked questions
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#525C64]">
                Concise answers covering materials, sizing, provenance, delivery windows, engraving, and lifetime care for the {product.title}.
              </p>
              <div className="mt-6 flex flex-col items-start gap-3">
                <Link
                  href="/guides/diamond-4cs-guide"
                  className="lux-underline text-xs font-medium uppercase tracking-[0.12em] text-[#0B1F3A]"
                >
                  Explore the Diamond 4Cs Guide
                </Link>
                <button
                  type="button"
                  onClick={() => setAppointmentOpen(true)}
                  className="lux-underline text-xs font-medium uppercase tracking-[0.12em] text-[#0F3D2E]"
                >
                  Speak With a Gemologist
                </button>
              </div>
            </div>

            <div className="divide-y divide-[#E2E6E4] border-y border-[#E2E6E4] lg:col-span-8">
              {faqs.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={faq.question} className="py-5">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                      className="flex w-full items-center justify-between gap-4 text-left"
                    >
                      <h3 className="font-serif text-xl font-normal text-[#111820] sm:text-[22px]">
                        {faq.question}
                      </h3>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#0B1F3A] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        strokeWidth={1.5}
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#525C64]">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 4: Similar Products Grid */}
        <section id="similar-pieces" className="mt-24 border-t border-[#E2E6E4] pt-14">
          <div className="mb-10 flex items-end justify-between border-b border-[#E2E6E4] pb-4">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#0F3D2E]">
                Curated Pairings
              </p>
              <h2 className="mt-1 font-serif text-3xl font-normal text-[#111820] lg:text-4xl">
                Similar pieces you may like
              </h2>
            </div>
            <Link
              href={`/collections/${
                isDiamond
                  ? 'loose-natural-diamonds'
                  : product.collection === 'Bridal'
                    ? 'bridal'
                    : 'fine-jewelry'
              }`}
              className="lux-underline text-xs font-medium uppercase tracking-[0.14em] text-[#0F3D2E]"
            >
              View Collection
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {similarProducts.map((item) => {
              const itemIsDiamond = item.collection === 'Loose Natural Diamonds';
              return (
                <Link
                  key={item.id}
                  href={`/products/${item.slug}`}
                  className="group flex flex-col text-center"
                >
                  <div className="relative aspect-square w-full overflow-hidden bg-[#F4F6F5]">
                    <span
                      className={`absolute top-3 left-3 z-10 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.08em] ${
                        itemIsDiamond
                          ? 'bg-[#0B1F3A] text-white'
                          : 'bg-white/95 text-[#0F3D2E]'
                      }`}
                    >
                      {itemIsDiamond
                        ? 'Natural'
                        : item.availability === 'Ready to Ship'
                          ? 'Ready To Gift'
                          : 'Made To Order'}
                    </span>
                    <img
                      src={item.image}
                      alt={item.alt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <div
                      className={`absolute inset-x-0 bottom-0 translate-y-full py-2.5 text-[10px] font-medium uppercase tracking-[0.16em] text-white transition-transform duration-300 group-hover:translate-y-0 ${
                        itemIsDiamond ? 'bg-[#0B1F3A]/92' : 'bg-[#0F3D2E]/92'
                      }`}
                    >
                      View Details
                    </div>
                  </div>
                  <h3 className="mt-4 text-[11px] font-medium uppercase tracking-[0.06em] text-[#111820] group-hover:text-[#0F3D2E]">
                    {item.title}
                  </h3>
                  <div className="mt-1 text-xs text-[#525C64] tabular-nums">
                    {formatCurrency(item.price)}
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}
