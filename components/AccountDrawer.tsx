'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Bookmark, Trash2, User, X } from 'lucide-react';
import { formatCurrency } from '@/lib/catalog';
import { useStore } from '@/lib/store-context';

export default function AccountDrawer() {
  const router = useRouter();
  const {
    accountOpen,
    setAccountOpen,
    accountProfile,
    setAccountProfile,
    savedDesigns,
    removeSavedDesign,
    setRingConfig,
    recentlyViewed,
    setActiveProduct,
    setAppointmentOpen,
  } = useStore();

  const [nameInput, setNameInput] = useState(accountProfile.name);
  const [emailInput, setEmailInput] = useState(accountProfile.email);
  const [savedToast, setSavedToast] = useState(false);

  if (!accountOpen) return null;

  function handleSaveProfile(e: React.FormEvent) {
    e.preventDefault();
    setAccountProfile({ name: nameInput.trim(), email: emailInput.trim() });
    setSavedToast(true);
    window.setTimeout(() => setSavedToast(false), 1800);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/35"
      role="dialog"
      aria-modal="true"
      aria-label="Personal account"
      onClick={() => setAccountOpen(false)}
    >
      <div
        className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E5E5E5] px-6 py-5">
          <div className="flex items-center gap-2.5">
            <User className="h-4 w-4 text-[#171614]" strokeWidth={1.5} />
            <h2 className="font-serif text-2xl font-normal text-[#171614]">
              {accountProfile.name ? `Welcome, ${accountProfile.name}` : 'My Account'}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setAccountOpen(false)}
            aria-label="Close account panel"
            className="flex h-9 w-9 items-center justify-center text-[#666666] hover:text-[#171614]"
          >
            <X className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-8">
          {/* Client Details */}
          <form onSubmit={handleSaveProfile} className="space-y-3 border-b border-[#E5E5E5] pb-7">
            <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#666666]">
              Client Profile
            </div>
            <input
              type="text"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              placeholder="Your name"
              className="w-full border border-[#E5E5E5] bg-white px-3.5 py-2.5 text-sm text-[#171614] focus:border-[#171614] focus:outline-none"
            />
            <input
              type="email"
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              placeholder="Email address"
              className="w-full border border-[#E5E5E5] bg-white px-3.5 py-2.5 text-sm text-[#171614] focus:border-[#171614] focus:outline-none"
            />
            <button
              type="submit"
              className="w-full bg-[#0F3D2E] py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#164F3C]"
            >
              {savedToast ? 'Profile Saved' : 'Save Client Details'}
            </button>
            <p className="text-[11px] text-[#666666]">
              Saved locally in this browser alongside your ring studies and recently viewed pieces.
            </p>
          </form>

          {/* Saved 3D Designs */}
          <div className="border-b border-[#E5E5E5] pb-7">
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#666666]">
                <Bookmark className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>Saved 3D Ring Designs ({savedDesigns.length})</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setAccountOpen(false);
                  router.push('/designer');
                }}
                className="text-[11px] uppercase tracking-[0.12em] text-[#171614] underline underline-offset-4"
              >
                Open Studio
              </button>
            </div>

            {savedDesigns.length === 0 ? (
              <p className="text-xs leading-relaxed text-[#666666]">
                No saved studies yet. Open the 3D Ring Designer to customize and save your favorite combinations.
              </p>
            ) : (
              <div className="space-y-3">
                {savedDesigns.map((d) => (
                  <div
                    key={d.id}
                    className="flex items-center justify-between gap-3 border border-[#E5E5E5] bg-[#F5F5F5] p-3"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setRingConfig(d.config);
                        setAccountOpen(false);
                        router.push('/designer');
                      }}
                      className="min-w-0 flex-1 text-left"
                    >
                      <div className="truncate font-serif text-base text-[#171614]">{d.name}</div>
                      <div className="text-[11px] text-[#666666]">
                        {d.savedAt} · {formatCurrency(d.totalUsd)}
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => removeSavedDesign(d.id)}
                      aria-label={`Delete ${d.name}`}
                      className="p-1.5 text-[#666666] hover:text-[#171614]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Recently Viewed */}
          <div>
            <div className="mb-3 text-[11px] font-medium uppercase tracking-[0.14em] text-[#666666]">
              Recently Viewed
            </div>
            {recentlyViewed.length === 0 ? (
              <p className="text-xs text-[#666666]">
                Pieces you explore across Bridal, Fine Jewelry, and Loose Natural Diamonds will appear here.
              </p>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                {recentlyViewed.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setAccountOpen(false);
                      setActiveProduct(item);
                    }}
                    className="group text-left"
                  >
                    <div className="aspect-square overflow-hidden bg-[#F5F5F5]">
                      <img
                        src={item.image}
                        alt={item.alt}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="mt-1.5 truncate text-[11px] uppercase tracking-[0.06em] text-[#171614]">
                      {item.title}
                    </div>
                    <div className="text-[11px] text-[#666666] tabular-nums">
                      {formatCurrency(item.price)}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Footer CTA */}
        <div className="border-t border-[#E5E5E5] bg-white p-6">
          <button
            type="button"
            onClick={() => {
              setAccountOpen(false);
              setAppointmentOpen(true);
            }}
            className="w-full border border-[#0B1F3A] py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#0B1F3A] transition-colors hover:bg-[#0B1F3A] hover:text-white"
          >
            Book a Private Appointment
          </button>
        </div>
      </div>
    </div>
  );
}
