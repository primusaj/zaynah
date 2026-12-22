'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { X } from 'lucide-react';
import {
  METALS,
  RING_SIZES,
  formatCurrency,
  type JewelryProduct,
  type MetalId,
} from '@/lib/catalog';
import { useStore } from '@/lib/store-context';

export default function ProductDetailModal() {
  const { activeProduct, setActiveProduct, addReadyToWear, setRingConfig } = useStore();
  const router = useRouter();

  if (!activeProduct) return null;

  return (
    <ProductDetailModalInner
      key={activeProduct.id}
      product={activeProduct}
      onClose={() => setActiveProduct(null)}
      onAddToBag={addReadyToWear}
      onCustomizeIn3D={(product, metalId) => {
        setRingConfig((prev) => ({
          ...prev,
          ...(product.customizable ?? {}),
          metalId,
          prongMetalId: product.customizable?.prongMetalId ?? metalId,
          engraving: {
            ...prev.engraving,
            ...(product.customizable?.engraving ?? {}),
          },
        }));
        setActiveProduct(null);
        router.push('/designer');
      }}
    />
  );
}

function ProductDetailModalInner({
  product,
  onClose,
  onAddToBag,
  onCustomizeIn3D,
}: {
  product: JewelryProduct;
  onClose: () => void;
  onAddToBag: (product: JewelryProduct, metalId: MetalId, ringSize: string) => void;
  onCustomizeIn3D: (product: JewelryProduct, metalId: MetalId) => void;
}) {
  const [selectedMetal, setSelectedMetal] = useState<MetalId>(product.defaultMetal);
  const [selectedSize, setSelectedSize] = useState('6');

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141210]/55 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={product.title}
    >
      <div className="relative grid max-h-[90vh] w-full max-w-4xl grid-cols-1 overflow-y-auto bg-white md:grid-cols-2">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center bg-white/95 text-[#171614] hover:bg-white"
        >
          <X className="h-5 w-5" strokeWidth={1.5} />
        </button>

        <div className="bg-[#F5F5F5]">
          <img
            src={product.image}
            alt={product.alt}
            referrerPolicy="no-referrer"
            className="h-72 w-full object-cover md:h-full"
          />
        </div>

        <div className="flex flex-col justify-between p-7 lg:p-10">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#665F56]">
              <span>{product.collection}</span>
              <span aria-hidden="true">·</span>
              <span>{product.availability}</span>
            </div>
            <h3 className="mt-2 font-serif text-3xl text-[#141210]">{product.title}</h3>
            <p className="mt-2 text-xl text-[#141210] tabular-nums">{formatCurrency(product.price)}</p>
            <p className="mt-4 text-sm leading-relaxed text-[#665F56]">{product.summary}</p>

            <div className="mt-6">
              <span className="mb-2 block text-xs font-medium uppercase tracking-[0.14em] text-[#665F56]">
                Metal Finish
              </span>
              <div className="flex flex-wrap gap-2">
                {product.metals.map((metalId) => {
                  const metal = METALS.find((m) => m.id === metalId);
                  if (!metal) return null;
                  const active = selectedMetal === metalId;
                  return (
                    <button
                      key={metalId}
                      type="button"
                      onClick={() => setSelectedMetal(metalId)}
                      className={`inline-flex items-center gap-2 border px-3 py-2 text-xs transition-colors ${
                        active
                          ? 'border-[#171614] bg-[#F5F5F5] text-[#171614]'
                          : 'border-[#E5E5E5] text-[#666666] hover:border-[#171614]'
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

            <div className="mt-5">
              <label htmlFor="pdp-size" className="mb-2 block text-xs font-medium uppercase tracking-[0.14em] text-[#666666]">
                Ring Size
              </label>
              <select
                id="pdp-size"
                value={selectedSize}
                onChange={(e) => setSelectedSize(e.target.value)}
                className="w-full border border-[#E5E5E5] bg-white px-3.5 py-2.5 text-sm text-[#171614] focus:border-[#171614] focus:outline-none"
              >
                {RING_SIZES.map((sz) => (
                  <option key={sz} value={sz}>
                    US Size {sz}
                  </option>
                ))}
              </select>
            </div>

            <ul className="mt-6 space-y-1.5 border-t border-[#E5E5E5] pt-4 text-xs text-[#666666]">
              {product.specs.map((spec) => (
                <li key={spec}>· {spec}</li>
              ))}
            </ul>
          </div>

          <div className="mt-8 space-y-2.5">
            <button
              type="button"
              onClick={() => {
                onAddToBag(product, selectedMetal, selectedSize);
                onClose();
              }}
              className="w-full bg-[#0F3D2E] py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#164F3C]"
            >
              Add to Bag — {formatCurrency(product.price)}
            </button>
            {product.customizable && (
              <button
                type="button"
                onClick={() => onCustomizeIn3D(product, selectedMetal)}
                className="w-full border border-[#0B1F3A] py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#0B1F3A] transition-colors hover:bg-[#0B1F3A] hover:text-white"
              >
                Customize in 3D Ring Designer
              </button>
            )}
            <Link
              href={`/products/${product.slug}`}
              onClick={onClose}
              className="block w-full pt-2 text-center text-[11px] font-medium uppercase tracking-[0.14em] text-[#0F3D2E] underline underline-offset-4 hover:opacity-75"
            >
              View Full Details, Guides &amp; FAQs
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
