'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  Calendar,
  Check,
  Clock,
  Gem,
  Mail,
  MapPin,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Trash2,
  User,
} from 'lucide-react';
import {
  DIAMOND_CUTS,
  GEMSTONES,
  METALS,
  RING_SETTINGS,
  formatCurrency,
  type SavedDesign,
} from '@/lib/catalog';
import { useStore, type AccountProfile } from '@/lib/store-context';

type AccountTab = 'overview' | 'profile' | 'designs' | 'recent' | 'concierge';

function ProfileForm({
  initialProfile,
  onSave,
}: {
  initialProfile: AccountProfile;
  onSave: (profile: AccountProfile) => void;
}) {
  const [nameInput, setNameInput] = useState(initialProfile.name);
  const [emailInput, setEmailInput] = useState(initialProfile.email);
  const [savedToast, setSavedToast] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onSave({ name: nameInput.trim(), email: emailInput.trim() });
    setSavedToast(true);
    window.setTimeout(() => setSavedToast(false), 2400);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="account-name"
            className="mb-2 block text-[11px] font-medium uppercase tracking-[0.14em] text-[#525C64]"
          >
            Full Name
          </label>
          <input
            id="account-name"
            type="text"
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            placeholder="Amira Haddad"
            className="w-full border border-[#E2E6E4] bg-white px-4 py-3 text-sm text-[#111820] placeholder:text-[#8E989E] focus:border-[#0F3D2E] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="account-email"
            className="mb-2 block text-[11px] font-medium uppercase tracking-[0.14em] text-[#525C64]"
          >
            Email Address
          </label>
          <input
            id="account-email"
            type="email"
            value={emailInput}
            onChange={(e) => setEmailInput(e.target.value)}
            placeholder="client@example.com"
            className="w-full border border-[#E2E6E4] bg-white px-4 py-3 text-sm text-[#111820] placeholder:text-[#8E989E] focus:border-[#0F3D2E] focus:outline-none"
          />
        </div>
      </div>

      <div className="flex flex-col items-start justify-between gap-4 border-t border-[#E2E6E4] pt-5 sm:flex-row sm:items-center">
        <p className="flex items-start gap-2 text-xs leading-relaxed text-[#525C64]">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#0F3D2E]" strokeWidth={1.5} />
          <span>
            Client preferences, saved 3D studies, and recently viewed pieces are stored locally in this browser.
          </span>
        </p>

        <button
          type="submit"
          className="inline-flex shrink-0 items-center gap-2 bg-[#0F3D2E] px-6 py-3 text-[11px] font-medium uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#164F3C]"
        >
          {savedToast ? (
            <>
              <Check className="h-3.5 w-3.5" strokeWidth={2} />
              Profile Saved
            </>
          ) : (
            'Save Client Details'
          )}
        </button>
      </div>
    </form>
  );
}

function describeDesign(design: SavedDesign): string {
  const setting = RING_SETTINGS.find((s) => s.id === design.config.settingId)?.label ?? 'Setting';
  const metal = METALS.find((m) => m.id === design.config.metalId)?.shortLabel ?? '18k Gold';
  const cut = DIAMOND_CUTS.find((c) => c.id === design.config.cutId)?.label ?? 'Oval';
  const gem = GEMSTONES.find((g) => g.id === design.config.gemstone)?.label ?? 'Diamond';
  return `${design.config.carat.toFixed(2)}ct ${cut} ${gem} · ${setting} · ${metal} · Size ${design.config.ringSize}`;
}

export default function AccountPage() {
  const router = useRouter();
  const {
    cart,
    bagCount,
    setBagOpen,
    accountProfile,
    setAccountProfile,
    savedDesigns,
    removeSavedDesign,
    setRingConfig,
    recentlyViewed,
    setAppointmentOpen,
  } = useStore();

  const [activeTab, setActiveTab] = useState<AccountTab>('overview');

  const bagSubtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);

  const navItems: { id: AccountTab; label: string; icon: React.ComponentType<{ className?: string; strokeWidth?: number }>; count?: number }[] = [
    { id: 'overview', label: 'Overview', icon: Sparkles },
    { id: 'profile', label: 'Client Profile', icon: User },
    { id: 'designs', label: 'Saved 3D Designs', icon: Bookmark, count: savedDesigns.length },
    { id: 'recent', label: 'Recently Viewed', icon: Clock, count: recentlyViewed.length },
    { id: 'concierge', label: 'Concierge & Bag', icon: ShoppingBag, count: bagCount },
  ];

  const showProfile = activeTab === 'overview' || activeTab === 'profile';
  const showDesigns = activeTab === 'overview' || activeTab === 'designs';
  const showRecent = activeTab === 'overview' || activeTab === 'recent';
  const showConcierge = activeTab === 'overview' || activeTab === 'concierge';

  return (
    <main className="bg-white">
      {/* Split Editorial Account Hero */}
      <section className="border-b border-[#E2E6E4] bg-white">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-12">
          <div className="flex flex-col justify-between px-6 py-12 lg:col-span-7 lg:px-10 lg:py-16">
            <div>
              <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-[#525C64]">
                <Link href="/" className="transition-colors hover:text-[#0F3D2E]">
                  Home
                </Link>
                <span>/</span>
                <span className="text-[#0B1F3A]">Account</span>
              </nav>

              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#0F3D2E]">
                Client Atelier · Personal Account
              </p>

              <h1 className="mt-3 font-serif text-4xl font-normal tracking-tight text-[#0B1F3A] sm:text-5xl">
                {accountProfile.name ? `Welcome, ${accountProfile.name}` : 'Your ZAYNAH Account'}
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#525C64]">
                Manage your client profile, revisit custom 3D ring studies, review pieces you recently explored, and connect directly with our New York City gemologists.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-[#E2E6E4] pt-7">
              <div>
                <div className="font-serif text-3xl text-[#0F3D2E] tabular-nums">{savedDesigns.length}</div>
                <div className="mt-1 text-[11px] uppercase tracking-[0.14em] text-[#525C64]">
                  Saved 3D Studies
                </div>
              </div>
              <div className="border-l border-[#E2E6E4] pl-6">
                <div className="font-serif text-3xl text-[#0B1F3A] tabular-nums">{recentlyViewed.length}</div>
                <div className="mt-1 text-[11px] uppercase tracking-[0.14em] text-[#525C64]">
                  Recently Viewed
                </div>
              </div>
              <div className="border-l border-[#E2E6E4] pl-6">
                <div className="font-serif text-3xl text-[#0B1F3A] tabular-nums">{bagCount}</div>
                <div className="mt-1 text-[11px] uppercase tracking-[0.14em] text-[#525C64]">
                  Pieces in Bag
                </div>
              </div>
            </div>
          </div>

          <div className="relative min-h-[320px] overflow-hidden bg-[#0B1F3A] lg:col-span-5 lg:min-h-[420px]">
            <img
              src="/assets/aistudio/8_4d054663.jpeg"
              alt="ZAYNAH private atelier editorial portrait"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/90 via-[#0B1F3A]/25 to-transparent" />
            <div className="absolute right-0 bottom-0 left-0 p-7 text-white lg:p-9">
              <div className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#E6D6B8]">
                Private Atelier Access
              </div>
              <p className="mt-2 font-serif text-2xl leading-snug text-white">
                Bespoke consultations &amp; saved studies, held ready for your visit.
              </p>
              <button
                type="button"
                onClick={() => setAppointmentOpen(true)}
                className="mt-5 inline-flex items-center gap-2 border-b border-[#B39359] pb-1 text-[11px] font-medium uppercase tracking-[0.16em] text-[#E6D6B8] transition-colors hover:border-white hover:text-white"
              >
                Book Private Appointment
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Two-Column Client Workspace */}
      <section className="mx-auto max-w-[1440px] px-6 py-12 lg:px-10 lg:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Navigation Rail */}
          <aside className="lg:col-span-3">
            <div className="lg:sticky lg:top-24">
              <div className="mb-3 text-[11px] font-medium uppercase tracking-[0.16em] text-[#525C64]">
                Atelier Menu
              </div>

              <nav aria-label="Account sections" className="flex flex-row gap-1 overflow-x-auto border-b border-[#E2E6E4] pb-3 lg:flex-col lg:gap-0 lg:overflow-visible lg:border-b-0 lg:border-t lg:pb-0">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const active = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveTab(item.id)}
                      className={`flex shrink-0 items-center justify-between gap-3 border-b-2 px-3 py-3 text-left text-xs uppercase tracking-[0.13em] transition-colors lg:border-b lg:border-l-2 lg:px-4 lg:py-3.5 ${
                        active
                          ? 'border-[#0F3D2E] bg-[#EEF3F1] font-medium text-[#0F3D2E] lg:border-b-[#E2E6E4] lg:border-l-[#0F3D2E]'
                          : 'border-transparent text-[#525C64] hover:bg-[#F8FAF9] hover:text-[#111820] lg:border-b-[#E2E6E4] lg:border-l-transparent'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 whitespace-nowrap">
                        <Icon className="h-4 w-4" strokeWidth={1.5} />
                        {item.label}
                      </span>
                      {typeof item.count === 'number' && (
                        <span
                          className={`text-[11px] tabular-nums ${
                            active ? 'text-[#0F3D2E]' : 'text-[#8E989E]'
                          }`}
                        >
                          {item.count}
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>

              {/* Showroom Concierge Card */}
              <div className="mt-8 hidden border border-[#E2E6E4] bg-[#F8FAF9] p-5 lg:block">
                <div className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#0B1F3A]">
                  NYC Showroom
                </div>
                <div className="mt-3 space-y-2 text-xs text-[#525C64]">
                  <p className="flex items-start gap-2">
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0F3D2E]" strokeWidth={1.5} />
                    <span>142 Mercer Street, New York, NY 10012</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Mail className="h-3.5 w-3.5 shrink-0 text-[#0F3D2E]" strokeWidth={1.5} />
                    <span>atelier@zaynah.com</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Calendar className="h-3.5 w-3.5 shrink-0 text-[#0F3D2E]" strokeWidth={1.5} />
                    <span>Tue–Sat · By Appointment</span>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setAppointmentOpen(true)}
                  className="mt-5 w-full border border-[#0B1F3A] py-2.5 text-[11px] font-medium uppercase tracking-[0.15em] text-[#0B1F3A] transition-colors hover:bg-[#0B1F3A] hover:text-white"
                >
                  Schedule Viewing
                </button>
              </div>
            </div>
          </aside>

          {/* Main Dashboard Content */}
          <div className="space-y-12 lg:col-span-9">
            {/* Client Profile */}
            {showProfile && (
              <section className="border border-[#E2E6E4] bg-white p-6 sm:p-8">
                <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-[#E2E6E4] pb-5">
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#0F3D2E]">
                      Personal Details
                    </p>
                    <h2 className="mt-1 font-serif text-3xl font-normal text-[#0B1F3A]">
                      Client Profile
                    </h2>
                  </div>
                  {accountProfile.email && (
                    <span className="text-xs text-[#525C64]">
                      Registered for concierge notes: <span className="text-[#111820]">{accountProfile.email}</span>
                    </span>
                  )}
                </div>

                <ProfileForm
                  key={`${accountProfile.name}-${accountProfile.email}`}
                  initialProfile={accountProfile}
                  onSave={setAccountProfile}
                />
              </section>
            )}

            {/* Saved 3D Ring Designs */}
            {showDesigns && (
              <section className="border border-[#E2E6E4] bg-white p-6 sm:p-8">
                <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-[#E2E6E4] pb-5">
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#0F3D2E]">
                      Bespoke Archive
                    </p>
                    <h2 className="mt-1 font-serif text-3xl font-normal text-[#0B1F3A]">
                      Saved 3D Ring Designs
                    </h2>
                  </div>
                  <Link
                    href="/designer"
                    className="inline-flex items-center gap-2 border-b border-[#0B1F3A] pb-0.5 text-[11px] font-medium uppercase tracking-[0.15em] text-[#0B1F3A] transition-colors hover:border-[#0F3D2E] hover:text-[#0F3D2E]"
                  >
                    Open 3D Studio
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </Link>
                </div>

                {savedDesigns.length === 0 ? (
                  <div className="flex flex-col items-start justify-between gap-6 bg-[#F8FAF9] p-6 sm:flex-row sm:items-center sm:p-8">
                    <div className="max-w-lg">
                      <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#0B1F3A]">
                        <Gem className="h-4 w-4 text-[#0F3D2E]" strokeWidth={1.5} />
                        No saved studies yet
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-[#525C64]">
                        Explore diamond cuts, orientations, and 18k gold or platinum settings in our interactive 3D Ring Designer, then save your favorite combinations here.
                      </p>
                    </div>
                    <Link
                      href="/designer"
                      className="shrink-0 bg-[#0B1F3A] px-6 py-3 text-[11px] font-medium uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#122E54]"
                    >
                      Launch 3D Designer
                    </Link>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {savedDesigns.map((design) => (
                      <div
                        key={design.id}
                        className="flex flex-col justify-between border border-[#E2E6E4] bg-[#F8FAF9] p-5 transition-colors hover:border-[#0F3D2E]"
                      >
                        <div>
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <h3 className="font-serif text-xl text-[#0B1F3A]">{design.name}</h3>
                              <p className="mt-0.5 text-[11px] uppercase tracking-[0.12em] text-[#525C64]">
                                Saved {design.savedAt}
                              </p>
                            </div>
                            <div className="font-serif text-xl text-[#0F3D2E] tabular-nums">
                              {formatCurrency(design.totalUsd)}
                            </div>
                          </div>
                          <p className="mt-3 text-xs leading-relaxed text-[#525C64]">
                            {describeDesign(design)}
                          </p>
                        </div>

                        <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#E2E6E4] pt-4">
                          <button
                            type="button"
                            onClick={() => {
                              setRingConfig(design.config);
                              router.push('/designer');
                            }}
                            className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.15em] text-[#0F3D2E] transition-colors hover:text-[#0B1F3A]"
                          >
                            Load in 3D Studio
                            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                          </button>

                          <button
                            type="button"
                            onClick={() => removeSavedDesign(design.id)}
                            aria-label={`Delete ${design.name}`}
                            className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.12em] text-[#525C64] transition-colors hover:text-[#7F1D1D]"
                          >
                            <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                            Delete
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            )}

            {/* Recently Viewed */}
            {showRecent && (
              <section className="border border-[#E2E6E4] bg-white p-6 sm:p-8">
                <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-[#E2E6E4] pb-5">
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#0B1F3A]">
                      Browsing History
                    </p>
                    <h2 className="mt-1 font-serif text-3xl font-normal text-[#0B1F3A]">
                      Recently Viewed Pieces
                    </h2>
                  </div>
                  <Link
                    href="/collections"
                    className="inline-flex items-center gap-2 border-b border-[#0B1F3A] pb-0.5 text-[11px] font-medium uppercase tracking-[0.15em] text-[#0B1F3A] transition-colors hover:border-[#0F3D2E] hover:text-[#0F3D2E]"
                  >
                    Explore All Collections
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </Link>
                </div>

                {recentlyViewed.length === 0 ? (
                  <div className="flex flex-col items-start justify-between gap-6 bg-[#F8FAF9] p-6 sm:flex-row sm:items-center sm:p-8">
                    <p className="max-w-lg text-sm leading-relaxed text-[#525C64]">
                      Pieces you explore across Bridal, Fine Jewelry, and Loose Natural Diamonds will appear here for effortless comparison.
                    </p>
                    <div className="flex shrink-0 flex-wrap gap-3">
                      <Link
                        href="/collections/bridal"
                        className="border border-[#0F3D2E] px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.15em] text-[#0F3D2E] transition-colors hover:bg-[#0F3D2E] hover:text-white"
                      >
                        Bridal
                      </Link>
                      <Link
                        href="/collections/loose-natural-diamonds"
                        className="border border-[#0B1F3A] px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.15em] text-[#0B1F3A] transition-colors hover:bg-[#0B1F3A] hover:text-white"
                      >
                        Diamond Vault
                      </Link>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
                    {recentlyViewed.map((item) => (
                      <Link
                        key={item.id}
                        href={`/products/${item.slug}`}
                        className="group block"
                      >
                        <div className="relative aspect-square overflow-hidden bg-[#F4F6F5]">
                          <img
                            src={item.image}
                            alt={item.alt}
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                          />
                          {item.isNew ? (
                            <span className="absolute top-3 left-3 bg-[#0B1F3A] px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-white">
                              New
                            </span>
                          ) : item.availability === 'Ready to Ship' ? (
                            <span className="absolute top-3 left-3 bg-[#0F3D2E] px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-white">
                              Ready to Ship
                            </span>
                          ) : null}
                          <div className="absolute inset-x-0 bottom-0 translate-y-full bg-[#0B1F3A]/92 py-2.5 text-center text-[10px] font-medium uppercase tracking-[0.16em] text-white transition-transform duration-300 group-hover:translate-y-0">
                            View Details
                          </div>
                        </div>
                        <div className="mt-3 text-xs font-medium uppercase tracking-[0.07em] text-[#111820] transition-colors group-hover:text-[#0F3D2E]">
                          {item.title}
                        </div>
                        <div className="mt-1 text-xs text-[#525C64] tabular-nums">
                          {formatCurrency(item.price)}
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </section>
            )}

            {/* Quick Atelier Actions & Bag Strip */}
            {showConcierge && (
              <section className="space-y-6">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#0F3D2E]">
                      Concierge &amp; Services
                    </p>
                    <h2 className="mt-1 font-serif text-3xl font-normal text-[#0B1F3A]">
                      Quick Atelier Access
                    </h2>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {/* Shopping Bag Card */}
                  <div className="flex flex-col justify-between border border-[#E2E6E4] bg-[#0B1F3A] p-6 text-white">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#E6D6B8]">
                          Shopping Bag
                        </span>
                        <ShoppingBag className="h-4 w-4 text-[#E6D6B8]" strokeWidth={1.5} />
                      </div>
                      <div className="mt-3 font-serif text-3xl tabular-nums">
                        {bagCount} {bagCount === 1 ? 'Piece' : 'Pieces'}
                      </div>
                      <p className="mt-1 text-xs text-white/75 tabular-nums">
                        {bagCount > 0
                          ? `Current subtotal: ${formatCurrency(bagSubtotal)} · Complimentary insured shipping`
                          : 'Your shopping bag is currently empty.'}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <Link
                        href={bagCount > 0 ? '/checkout' : '/collections'}
                        className="bg-[#0F3D2E] px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.15em] text-white transition-colors hover:bg-[#164F3C]"
                      >
                        {bagCount > 0 ? 'Proceed to Checkout' : 'Browse Catalog'}
                      </Link>
                      {bagCount > 0 && (
                        <button
                          type="button"
                          onClick={() => setBagOpen(true)}
                          className="border border-white/30 px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.15em] text-white transition-colors hover:border-white"
                        >
                          View Bag
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Private Viewing Card */}
                  <div className="flex flex-col justify-between border border-[#E2E6E4] bg-[#EEF3F1] p-6 text-[#111820]">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#0F3D2E]">
                          Private Viewing
                        </span>
                        <Calendar className="h-4 w-4 text-[#0F3D2E]" strokeWidth={1.5} />
                      </div>
                      <div className="mt-3 font-serif text-3xl text-[#0B1F3A]">
                        NYC Showroom
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#525C64]">
                        Meet privately with a senior gemologist at 142 Mercer Street or arrange a virtual stone presentation.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setAppointmentOpen(true)}
                      className="mt-6 self-start bg-[#0F3D2E] px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.15em] text-white transition-colors hover:bg-[#164F3C]"
                    >
                      Book Appointment
                    </button>
                  </div>

                  {/* Product Guides Card */}
                  <Link
                    href="/guides"
                    className="group flex items-start justify-between gap-4 border border-[#E2E6E4] bg-white p-6 transition-colors hover:border-[#0F3D2E]"
                  >
                    <div>
                      <div className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#525C64]">
                        Education
                      </div>
                      <div className="mt-2 font-serif text-2xl text-[#0B1F3A] transition-colors group-hover:text-[#0F3D2E]">
                        Product &amp; Diamond Guides
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#525C64]">
                        Sizing, care instructions, natural diamond grading, and setting comparisons.
                      </p>
                    </div>
                    <BookOpen className="mt-1 h-5 w-5 shrink-0 text-[#0F3D2E]" strokeWidth={1.5} />
                  </Link>

                  {/* 3D Ring Designer Card */}
                  <Link
                    href="/designer"
                    className="group flex items-start justify-between gap-4 border border-[#E2E6E4] bg-white p-6 transition-colors hover:border-[#0B1F3A]"
                  >
                    <div>
                      <div className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#525C64]">
                        Bespoke Tool
                      </div>
                      <div className="mt-2 font-serif text-2xl text-[#0B1F3A] transition-colors group-hover:text-[#0F3D2E]">
                        3D Ring Designer
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#525C64]">
                        Configure carat weight, cut orientation, precious metals, and band finishes live in 3D.
                      </p>
                    </div>
                    <Gem className="mt-1 h-5 w-5 shrink-0 text-[#0B1F3A]" strokeWidth={1.5} />
                  </Link>
                </div>
              </section>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
