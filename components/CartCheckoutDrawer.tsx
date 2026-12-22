'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { formatCurrency, type CartItem } from '@/lib/catalog';

interface CartCheckoutDrawerProps {
  open: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
}

export default function CartCheckoutDrawer({
  open,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
}: CartCheckoutDrawerProps) {
  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const count = items.reduce((acc, i) => acc + i.quantity, 0);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#111820]/45"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Helper Bag Header */}
        <div className="flex items-center justify-between border-b border-[#E2E6E4] px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E2E6E4] bg-[#EEF3F1] text-[#0F3D2E]">
              <ShoppingBag className="h-4 w-4" strokeWidth={1.5} />
            </div>
            <div>
              <h2 className="font-serif text-2xl font-normal text-[#111820]">
                Shopping Bag
              </h2>
              <p className="text-[11px] text-[#525C64] tabular-nums">
                {count} {count === 1 ? 'piece' : 'pieces'} · Insured shipping complimentary
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="flex h-9 w-9 items-center justify-center text-[#525C64] transition-colors hover:text-[#111820]"
          >
            <X className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </div>

        {/* Helper Bag Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#EEF3F1] text-[#0F3D2E]">
                <ShoppingBag className="h-7 w-7" strokeWidth={1.25} />
              </div>
              <p className="font-serif text-2xl text-[#111820]">Your bag is empty</p>
              <p className="mt-2 max-w-xs text-sm text-[#525C64]">
                Discover Bridal, Fine Jewelry, and Loose Natural Diamonds — or design a custom ring in 3D.
              </p>
              <div className="mt-7 flex flex-col gap-3">
                <Link
                  href="/collections/bridal"
                  onClick={onClose}
                  className="bg-[#0F3D2E] px-7 py-3 text-xs font-medium uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#164F3C]"
                >
                  Shop Bridal
                </Link>
                <button
                  type="button"
                  onClick={onClose}
                  className="border border-[#0B1F3A] px-7 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#0B1F3A] transition-colors hover:bg-[#0B1F3A] hover:text-white"
                >
                  Continue Browsing
                </button>
              </div>
            </div>
          ) : (
            <div className="divide-y divide-[#E2E6E4]">
              {items.map((item) => (
                <div key={item.id} className="flex gap-4 py-5 first:pt-0">
                  <img
                    src={item.image}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="h-24 w-24 shrink-0 bg-[#F4F6F5] object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-serif text-lg leading-snug text-[#111820]">
                        {item.title}
                      </h3>
                      <span className="text-sm font-medium text-[#111820] tabular-nums whitespace-nowrap">
                        {formatCurrency(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#525C64]">{item.subtitle}</p>
                    {item.ringConfig?.engraving.bandText.trim() && (
                      <p className="mt-1 text-[11px] text-[#0F3D2E]">
                        Inner Band: &ldquo;{item.ringConfig.engraving.bandText.trim()}&rdquo;
                      </p>
                    )}
                    {item.ringConfig?.engraving.outerMonogram.trim() && (
                      <p className="mt-0.5 text-[11px] text-[#0F3D2E]">
                        Outer Monogram: {item.ringConfig.engraving.outerMonogram.trim().toUpperCase()}
                      </p>
                    )}
                    {item.ringConfig?.engraving.diamondInscription.trim() && (
                      <p className="mt-0.5 text-[11px] text-[#0B1F3A]">
                        Girdle: {item.ringConfig.engraving.diamondInscription.trim().toUpperCase()}
                      </p>
                    )}

                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center border border-[#E2E6E4]">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, -1)}
                          aria-label="Decrease quantity"
                          className="flex h-8 w-8 items-center justify-center text-[#525C64] hover:text-[#111820]"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-7 text-center text-xs tabular-nums text-[#111820]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, 1)}
                          aria-label="Increase quantity"
                          className="flex h-8 w-8 items-center justify-center text-[#525C64] hover:text-[#111820]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        aria-label="Remove item"
                        className="inline-flex items-center gap-1 text-xs text-[#525C64] hover:text-[#111820]"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Helper Bag Footer — Direct Link to Standalone Checkout */}
        {items.length > 0 && (
          <div className="border-t border-[#E2E6E4] bg-[#F8FAF9] px-6 py-5">
            <div className="mb-1 flex items-baseline justify-between">
              <span className="text-xs font-medium uppercase tracking-[0.14em] text-[#525C64]">
                Subtotal
              </span>
              <span className="font-serif text-2xl text-[#111820] tabular-nums">
                {formatCurrency(subtotal)}
              </span>
            </div>
            <p className="mb-4 text-[11px] text-[#525C64]">
              Complimentary insured courier &amp; linen box calculated at checkout.
            </p>

            <Link
              href="/checkout"
              onClick={onClose}
              className="flex w-full items-center justify-center gap-2 bg-[#0F3D2E] py-4 text-xs font-medium uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#164F3C]"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
            </Link>

            <button
              type="button"
              onClick={onClose}
              className="mt-3 block w-full py-1.5 text-center text-[11px] uppercase tracking-[0.14em] text-[#0B1F3A] underline underline-offset-4 hover:opacity-75"
            >
              Continue Browsing
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
