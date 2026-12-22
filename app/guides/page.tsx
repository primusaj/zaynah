import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PRODUCT_GUIDES } from '@/lib/guides';

export const metadata = {
  title: 'Product Guides & Jewelry Education — ZAYNAH',
  description:
    'Expert guides on ring sizing, the diamond 4Cs, natural diamond provenance, recycled 18k gold and platinum finishes, care, and laser engraving.',
};

export default function GuidesIndexPage() {
  return (
    <main className="bg-white">
      <div className="mx-auto max-w-[1440px] px-6 pt-10 pb-24 lg:px-10">
        <nav aria-label="Breadcrumb" className="text-[11px] text-[#525C64]">
          <Link href="/" className="underline underline-offset-4 hover:text-[#0F3D2E]">
            Home
          </Link>
          <span className="mx-1.5">/</span>
          <span className="text-[#111820]">Product Guides</span>
        </nav>

        <div className="mt-8 max-w-2xl border-b border-[#E2E6E4] pb-8">
          <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#0F3D2E]">
            Atelier Knowledge
          </p>
          <h1 className="mt-2 font-serif text-4xl font-normal text-[#111820] lg:text-5xl">
            Product Guides
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#525C64]">
            Direct, practical answers from our New York gemologists covering sizing, natural diamond grading, precious metal finishes, and heirloom care.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {PRODUCT_GUIDES.map((guide) => {
            const isNavy = guide.accent === 'midnight';
            return (
              <Link
                key={guide.slug}
                href={`/guides/${guide.slug}`}
                className="group flex flex-col overflow-hidden border border-[#E2E6E4] bg-white transition-colors hover:border-[#0F3D2E]"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#F4F6F5]">
                  <img
                    src={guide.image}
                    alt={guide.alt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-7">
                  <div>
                    <div
                      className={`text-[10px] font-medium uppercase tracking-[0.18em] ${
                        isNavy ? 'text-[#0B1F3A]' : 'text-[#0F3D2E]'
                      }`}
                    >
                      {guide.category} · {guide.readTime}
                    </div>
                    <h2 className="mt-2 font-serif text-3xl font-normal text-[#111820]">
                      {guide.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#525C64]">
                      {guide.description}
                    </p>
                  </div>
                  <div
                    className={`mt-6 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] ${
                      isNavy ? 'text-[#0B1F3A]' : 'text-[#0F3D2E]'
                    }`}
                  >
                    <span>Read Guide</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </main>
  );
}
