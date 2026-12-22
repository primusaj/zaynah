import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CATALOG_PRODUCTS, type JewelryProduct } from '@/lib/catalog';
import { getProductFaqs } from '@/lib/guides';
import { fetchCatalogProducts } from '@/lib/sanity/client';
import ProductDetailPage from '@/components/ProductDetailPage';

const SITE_URL = process.env.APP_URL?.trim().replace(/\/+$/, '') || '';

export function generateStaticParams() {
  return CATALOG_PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { products } = await fetchCatalogProducts();
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    return {
      title: 'Piece Not Found | ZAYNAH',
      description: 'Explore ZAYNAH bridal rings, fine jewelry, and certified loose natural diamonds.',
    };
  }

  const title = `${product.title} | ZAYNAH`;
  const rawDescription = `${product.summary} ${product.collection} crafted in New York City. ${product.shipWindow}.`;
  const description =
    rawDescription.length > 158
      ? `${rawDescription.slice(0, 155).trimEnd()}...`
      : rawDescription;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'website',
      images: product.image ? [{ url: product.image, alt: product.alt }] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}

function getSimilarProducts(
  product: JewelryProduct,
  allProducts: JewelryProduct[]
): JewelryProduct[] {
  const candidates = allProducts.filter((p) => p.id !== product.id);
  const scored = candidates.map((candidate) => {
    let score = 0;
    if (candidate.collection === product.collection) score += 4;
    if (candidate.category === product.category) score += 3;
    const sharedTags = candidate.tags.filter((t) => product.tags.includes(t)).length;
    score += sharedTags;
    return { candidate, score };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, 4).map((entry) => entry.candidate);
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { products } = await fetchCatalogProducts();
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  const similarProducts = getSimilarProducts(product, products);
  const faqs = getProductFaqs(product);

  const productUrl = SITE_URL ? `${SITE_URL}/products/${product.slug}` : `/products/${product.slug}`;
  const productImage = SITE_URL ? `${SITE_URL}${product.image}` : product.image;
  const collectionHref =
    product.collection === 'Loose Natural Diamonds'
      ? '/collections/loose-natural-diamonds'
      : product.collection === 'Bridal'
        ? '/collections/bridal'
        : '/collections/fine-jewelry';

  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.title,
    description: product.summary,
    image: productImage,
    sku: product.id,
    brand: {
      '@type': 'Brand',
      name: 'ZAYNAH',
    },
    category: product.collection,
    offers: {
      '@type': 'Offer',
      url: productUrl,
      priceCurrency: 'USD',
      price: product.price,
      availability:
        product.availability === 'Ready to Ship'
          ? 'https://schema.org/InStock'
          : 'https://schema.org/MadeToOrder',
    },
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: SITE_URL || '/',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: product.collection,
        item: SITE_URL ? `${SITE_URL}${collectionHref}` : collectionHref,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: product.title,
        item: productUrl,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <ProductDetailPage
        product={product}
        similarProducts={similarProducts}
        faqs={faqs}
      />
    </>
  );
}
