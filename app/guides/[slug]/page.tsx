import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PRODUCT_GUIDES } from '@/lib/guides';

export function generateStaticParams() {
  return PRODUCT_GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = PRODUCT_GUIDES.find((g) => g.slug === slug);
  if (!guide) return { title: 'Guide — ZAYNAH' };
  return {
    title: `${guide.title} — ZAYNAH`,
    description: guide.description,
    openGraph: {
      title: `${guide.title} — ZAYNAH`,
      description: guide.description,
      type: 'article',
    },
  };
}

export default async function GuideDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = PRODUCT_GUIDES.find((g) => g.slug === slug);
  if (!guide) notFound();

  const otherGuides = PRODUCT_GUIDES.filter((g) => g.slug !== guide.slug);
  const isNavy = guide.accent === 'midnight';

  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: guide.title,
    description: guide.description,
    publisher: {
      '@type': 'Organization',
      name: 'ZAYNAH',
    },
  };

  return (
    <main className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }}
      />

      <article className="mx-auto max-w-[1440px] px-6 pt-10 pb-24 lg:px-10">
        <div className="mb-8 flex items-center justify-between border-b border-[#E2E6E4] pb-4 text-[11px] text-[#525C64]">
          <Link
            href="/guides"
            className="inline-flex items-center gap-1.5 uppercase tracking-[0.14em] text-[#111820] hover:text-[#0F3D2E]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>All Product Guides</span>
          </Link>
          <span>{guide.category} · {guide.readTime}</span>
        </div>

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="aspect-[4/5] overflow-hidden bg-[#F4F6F5]">
              <img
                src={guide.image}
                alt={guide.alt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <p
              className={`text-[11px] font-medium uppercase tracking-[0.2em] ${
                isNavy ? 'text-[#0B1F3A]' : 'text-[#0F3D2E]'
              }`}
            >
              {guide.category}
            </p>
            <h1 className="mt-2 font-serif text-4xl font-normal leading-tight text-[#111820] lg:text-5xl text-balance">
              {guide.title}
            </h1>
            <p className="mt-4 max-w-2xl font-serif text-xl italic leading-relaxed text-[#525C64]">
              {guide.description}
            </p>

            <div className="mt-10 space-y-8 border-t border-[#E2E6E4] pt-8">
              {guide.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="font-serif text-2xl font-normal text-[#111820]">
                    {section.heading}
                  </h2>
                  <p className="mt-2.5 max-w-2xl text-[15px] leading-[1.75] text-[#525C64]">
                    {section.body}
                  </p>
                  {section.bullets && (
                    <ul className="mt-4 space-y-2 border border-[#E2E6E4] bg-[#F4F6F5] p-5 text-sm text-[#111820]">
                      {section.bullets.map((b) => (
                        <li key={b}>· {b}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>

            <div className="mt-12 flex flex-wrap gap-3">
              <Link
                href="/designer"
                className="bg-[#0F3D2E] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#164F3C]"
              >
                Design Your Ring in 3D
              </Link>
              <Link
                href="/collections/loose-natural-diamonds"
                className="border border-[#0B1F3A] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#0B1F3A] transition-colors hover:bg-[#0B1F3A] hover:text-white"
              >
                Explore Loose Diamonds
              </Link>
            </div>
          </div>
        </div>

        {/* More Guides */}
        <section className="mt-20 border-t border-[#E2E6E4] pt-12">
          <h2 className="mb-8 font-serif text-3xl font-normal text-[#111820]">
            More Product Guides
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {otherGuides.map((item) => (
              <Link
                key={item.slug}
                href={`/guides/${item.slug}`}
                className="group flex flex-col justify-between border border-[#E2E6E4] p-6 transition-colors hover:border-[#0F3D2E]"
              >
                <div>
                  <div className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#0F3D2E]">
                    {item.category} · {item.readTime}
                  </div>
                  <h3 className="mt-2 font-serif text-2xl font-normal text-[#111820]">
                    {item.shortTitle}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#525C64]">
                    {item.description}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1 text-[11px] font-medium uppercase tracking-[0.14em] text-[#0B1F3A]">
                  <span>Read Guide</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </article>
    </main>
  );
}
