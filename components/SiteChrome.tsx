'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import {
  BRIDAL_NAV_LINKS,
  FINE_JEWELRY_NAV_LINKS,
  PRIMARY_COLLECTIONS,
  SHOP_BY_STYLE_LINKS,
} from '@/lib/catalog';
import { useStore } from '@/lib/store-context';
import CartCheckoutDrawer from '@/components/CartCheckoutDrawer';
import ProductDetailModal from '@/components/ProductDetailModal';
import JournalModal from '@/components/JournalModal';
import AppointmentModal from '@/components/AppointmentModal';
import SearchDrawer from '@/components/SearchDrawer';

type OpenMenu = 'bridal' | 'fine' | 'diamonds' | null;

export default function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const {
    cart,
    bagCount,
    bagOpen,
    setBagOpen,
    setSearchOpen,
    setAppointmentOpen,
    activeStory,
    setActiveStory,
    updateQty,
    removeItem,
  } = useStore();

  const [bannerVisible, setBannerVisible] = useState(true);
  const [openMenu, setOpenMenu] = useState<OpenMenu>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [newsletterMessage, setNewsletterMessage] = useState('');

  async function handleNewsletterSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterStatus('loading');
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: newsletterEmail.trim() }),
      });
      const data = await res.json();
      if (!res.ok) {
        setNewsletterStatus('error');
        setNewsletterMessage(data.error || 'Please enter a valid email address.');
        return;
      }
      setNewsletterStatus('success');
      setNewsletterMessage(
        data.emailSent
          ? 'Thank you. A welcome note has been sent from ZAYNAH.'
          : 'You are subscribed to seasonal Vault releases.'
      );
      setNewsletterEmail('');
    } catch {
      setNewsletterStatus('error');
      setNewsletterMessage('Unable to subscribe right now.');
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#111820]">
      {/* Deep Forest Green Announcement Bar */}
      {bannerVisible && (
        <>
          <div className="relative flex h-9 items-center justify-center bg-[#0F3D2E] px-10 text-center text-[11px] font-medium uppercase tracking-[0.14em] text-white">
            <span className="truncate">
              Complimentary Insured Shipping &amp; Engraving on Every ZAYNAH Order
            </span>
            <button
              type="button"
              aria-label="Dismiss announcement"
              onClick={() => setBannerVisible(false)}
              className="absolute right-3 flex h-6 w-6 items-center justify-center text-white/75 transition-opacity hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="grid grid-cols-1 border-b border-[#E2E6E4] bg-white text-center text-[11px] uppercase tracking-[0.12em] text-[#0B1F3A] sm:grid-cols-2">
            <Link
              href="/collections/ready-to-ship"
              className="border-b border-[#E2E6E4] py-2 transition-colors hover:bg-[#EEF3F1] hover:text-[#0F3D2E] sm:border-r sm:border-b-0"
            >
              Order &amp; Delivery Timelines
            </Link>
            <button
              type="button"
              onClick={() => setAppointmentOpen(true)}
              className="py-2 uppercase tracking-[0.12em] transition-colors hover:bg-[#EEF2F7] hover:text-[#0B1F3A]"
            >
              Local to NYC? Shop Ready to Gift in Person
            </button>
          </div>
        </>
      )}

      {/* Pure-White Centered-Wordmark Flagship Header */}
      <header
        className="sticky top-0 z-40 border-b border-[#E2E6E4] bg-white/98 backdrop-blur-sm"
        onMouseLeave={() => setOpenMenu(null)}
      >
        <div className="mx-auto grid h-[72px] max-w-[1440px] grid-cols-3 items-center px-5 lg:px-10">
          {/* Left Navigation: Exact 3 Collections */}
          <div className="flex items-center">
            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="flex h-10 w-10 items-center justify-center text-[#111820] lg:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" strokeWidth={1.5} /> : <Menu className="h-5 w-5" strokeWidth={1.5} />}
            </button>

            <nav
              aria-label="Primary collections"
              className="hidden items-center gap-7 text-[11px] font-medium uppercase tracking-[0.13em] text-[#111820] lg:flex"
            >
              <Link
                href="/collections/bridal"
                data-active={pathname === '/collections/bridal' || openMenu === 'bridal'}
                onMouseEnter={() => setOpenMenu('bridal')}
                onClick={() => setOpenMenu(null)}
                className="lux-underline py-1 whitespace-nowrap shrink-0 text-[#111820] hover:text-[#0F3D2E]"
              >
                Bridal
              </Link>

              <Link
                href="/collections/fine-jewelry"
                data-active={pathname === '/collections/fine-jewelry' || openMenu === 'fine'}
                onMouseEnter={() => setOpenMenu('fine')}
                onClick={() => setOpenMenu(null)}
                className="lux-underline py-1 whitespace-nowrap shrink-0 text-[#111820] hover:text-[#0F3D2E]"
              >
                Fine Jewelry
              </Link>

              <Link
                href="/collections/loose-natural-diamonds"
                data-active={pathname === '/collections/loose-natural-diamonds' || openMenu === 'diamonds'}
                onMouseEnter={() => setOpenMenu('diamonds')}
                onClick={() => setOpenMenu(null)}
                className="lux-underline py-1 whitespace-nowrap shrink-0 text-[#111820] hover:text-[#0B1F3A]"
              >
                Loose Natural Diamonds
              </Link>
            </nav>
          </div>

          {/* Center Wordmark: Z A Y N A H */}
          <div className="flex justify-center">
            <Link
              href="/"
              onClick={() => setOpenMenu(null)}
              className="pl-[0.44em] font-serif text-[23px] font-normal uppercase tracking-[0.44em] text-[#0B1F3A] transition-colors hover:text-[#0F3D2E] whitespace-nowrap shrink-0 sm:text-[26px]"
            >
              ZAYNAH
            </Link>
          </div>

          {/* Right Navigation & Minimal Luxury Icons */}
          <div className="flex items-center justify-end gap-3 sm:gap-5">
            <button
              type="button"
              onClick={() => setAppointmentOpen(true)}
              className="lux-underline hidden py-1 text-[11px] font-medium uppercase tracking-[0.13em] text-[#111820] hover:text-[#0F3D2E] whitespace-nowrap shrink-0 xl:inline-flex"
            >
              Book an Appointment
            </button>

            <Link
              href="/#about-us"
              className="lux-underline hidden py-1 text-[11px] font-medium uppercase tracking-[0.13em] text-[#111820] hover:text-[#0B1F3A] whitespace-nowrap shrink-0 xl:inline-flex"
            >
              About
            </Link>

            <button
              type="button"
              aria-label="Search catalog"
              onClick={() => setSearchOpen(true)}
              className="flex h-9 w-9 items-center justify-center rounded-full text-[#111820] transition-colors hover:bg-[#EEF3F1] hover:text-[#0F3D2E]"
            >
              <Search className="h-[18px] w-[18px]" strokeWidth={1.5} />
            </button>

            <Link
              href="/account"
              aria-label="Personal account"
              aria-current={pathname === '/account' ? 'page' : undefined}
              className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-[#EEF2F7] hover:text-[#0B1F3A] ${
                pathname === '/account'
                  ? 'bg-[#EEF2F7] text-[#0B1F3A]'
                  : 'text-[#111820]'
              }`}
            >
              <User className="h-[18px] w-[18px]" strokeWidth={1.5} />
            </Link>

            <button
              type="button"
              aria-label={`Shopping bag (${bagCount} items)`}
              onClick={() => setBagOpen(true)}
              className="relative flex h-9 w-9 items-center justify-center rounded-full text-[#111820] transition-colors hover:bg-[#EEF3F1] hover:text-[#0F3D2E]"
            >
              <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.5} />
              {bagCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#0F3D2E] px-1 text-[9px] font-semibold leading-none text-white tabular-nums">
                  {bagCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-[#E2E6E4] bg-white px-6 py-6 lg:hidden">
            <nav className="flex flex-col space-y-4 text-xs font-medium uppercase tracking-[0.14em] text-[#111820]">
              {PRIMARY_COLLECTIONS.map((col) => (
                <Link
                  key={col.slug}
                  href={`/collections/${col.slug}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-1 hover:text-[#0F3D2E]"
                >
                  {col.label}
                </Link>
              ))}
              <Link href="/designer" onClick={() => setMobileMenuOpen(false)} className="py-1 text-[#0B1F3A]">
                3D Ring Designer
              </Link>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setAppointmentOpen(true);
                }}
                className="py-1 text-left uppercase tracking-[0.14em] text-[#0F3D2E]"
              >
                Book an Appointment
              </button>
              <Link href="/#about-us" onClick={() => setMobileMenuOpen(false)} className="py-1">
                About
              </Link>
            </nav>
          </div>
        )}

        {/* Mega-Menu: Bridal (Forest Green accent) */}
        {openMenu === 'bridal' && (
          <div className="absolute right-0 left-0 hidden border-t border-[#E2E6E4] bg-white shadow-[0_24px_48px_-12px_rgba(11,31,58,0.12)] lg:block">
            <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-10 px-10 py-10">
              <div className="col-span-3">
                <div className="mb-4 text-[11px] font-medium uppercase tracking-[0.16em] text-[#0F3D2E]">
                  Bridal Collection
                </div>
                <ul className="space-y-3 text-sm text-[#111820]">
                  <li>
                    <Link href="/collections/bridal" onClick={() => setOpenMenu(null)} className="lux-underline hover:text-[#0F3D2E]">
                      Shop All Bridal
                    </Link>
                  </li>
                  {BRIDAL_NAV_LINKS.map((item) => (
                    <li key={item.slug}>
                      <Link
                        href={`/collections/${item.slug}`}
                        onClick={() => setOpenMenu(null)}
                        className="lux-underline hover:text-[#0F3D2E]"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="col-span-4">
                <div className="mb-4 text-[11px] font-medium uppercase tracking-[0.16em] text-[#0F3D2E]">
                  Shop By Style
                </div>
                <ul className="grid grid-cols-2 gap-y-3 text-sm text-[#111820]">
                  {SHOP_BY_STYLE_LINKS.map((st) => (
                    <li key={st.label}>
                      <Link href={st.href} onClick={() => setOpenMenu(null)} className="lux-underline hover:text-[#0F3D2E]">
                        {st.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="col-span-5">
                <Link
                  href="/designer"
                  onClick={() => setOpenMenu(null)}
                  className="group block overflow-hidden bg-[#0F3D2E] text-white"
                >
                  <div className="aspect-[16/9] overflow-hidden">
                    <img
                      src="/images/eastwest-bezel.jpg"
                      alt="East-west oval bezel engagement ring"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex items-center justify-between px-5 py-3.5 text-xs">
                    <span className="font-serif text-lg tracking-wide text-white">Design Your Ring in 3D</span>
                    <span className="border-b border-[#B39359] pb-0.5 text-[11px] uppercase tracking-[0.14em] text-[#E6D6B8]">
                      Launch Studio
                    </span>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Mega-Menu: Fine Jewelry (Crisp Alabaster & Forest Green) */}
        {openMenu === 'fine' && (
          <div className="absolute right-0 left-0 hidden border-t border-[#E2E6E4] bg-white shadow-[0_24px_48px_-12px_rgba(11,31,58,0.12)] lg:block">
            <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-10 px-10 py-10">
              <div className="col-span-4">
                <div className="mb-4 text-[11px] font-medium uppercase tracking-[0.16em] text-[#0F3D2E]">
                  Fine Jewelry
                </div>
                <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-[#111820]">
                  <li>
                    <Link href="/collections/fine-jewelry" onClick={() => setOpenMenu(null)} className="lux-underline hover:text-[#0F3D2E]">
                      Shop All Fine Jewelry
                    </Link>
                  </li>
                  {FINE_JEWELRY_NAV_LINKS.map((item) => (
                    <li key={item.slug}>
                      <Link
                        href={`/collections/${item.slug}`}
                        onClick={() => setOpenMenu(null)}
                        className="lux-underline hover:text-[#0F3D2E]"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="col-span-3">
                <div className="mb-4 text-[11px] font-medium uppercase tracking-[0.16em] text-[#0F3D2E]">
                  Curated Edits
                </div>
                <ul className="space-y-3 text-sm text-[#111820]">
                  <li>
                    <Link href="/collections/pinky-rings" onClick={() => setOpenMenu(null)} className="lux-underline hover:text-[#0F3D2E]">
                      Signature Pinky Rings
                    </Link>
                  </li>
                  <li>
                    <Link href="/collections/personalizable" onClick={() => setOpenMenu(null)} className="lux-underline hover:text-[#0F3D2E]">
                      Personalizable &amp; Engraved
                    </Link>
                  </li>
                  <li>
                    <Link href="/collections/ready-to-ship" onClick={() => setOpenMenu(null)} className="lux-underline hover:text-[#0F3D2E]">
                      Ready To Gift
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="col-span-5">
                <Link
                  href="/collections/fine-jewelry"
                  onClick={() => setOpenMenu(null)}
                  className="group block overflow-hidden bg-[#EEF3F1]"
                >
                  <div className="aspect-[16/9] overflow-hidden">
                    <img
                      src="/images/pinky-signet.jpg"
                      alt="Signature champagne diamond pinky ring"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex items-center justify-between px-5 py-3.5 text-xs">
                    <span className="font-serif text-lg text-[#0F3D2E]">The Perfect Gift</span>
                    <span className="border-b border-[#0F3D2E] pb-0.5 text-[11px] uppercase tracking-[0.14em] text-[#0F3D2E]">
                      Explore
                    </span>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Mega-Menu: Loose Natural Diamonds (Midnight Dark Blue accent) */}
        {openMenu === 'diamonds' && (
          <div className="absolute right-0 left-0 hidden border-t border-[#E2E6E4] bg-white shadow-[0_24px_48px_-12px_rgba(11,31,58,0.12)] lg:block">
            <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-10 px-10 py-10">
              <div className="col-span-5">
                <div className="mb-4 text-[11px] font-medium uppercase tracking-[0.16em] text-[#0B1F3A]">
                  Loose Natural Diamonds
                </div>
                <ul className="space-y-3 text-sm text-[#111820]">
                  <li>
                    <Link href="/collections/loose-natural-diamonds" onClick={() => setOpenMenu(null)} className="lux-underline hover:text-[#0B1F3A]">
                      Shop All Loose Natural Diamonds
                    </Link>
                  </li>
                  <li>
                    <Link href="/collections/diamond-vault" onClick={() => setOpenMenu(null)} className="lux-underline hover:text-[#0B1F3A]">
                      The Diamond Vault
                    </Link>
                  </li>
                  <li>
                    <Link href="/designer" onClick={() => setOpenMenu(null)} className="lux-underline hover:text-[#0B1F3A]">
                      Pair With ZAYNAH Signature Setting
                    </Link>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => {
                        setOpenMenu(null);
                        setAppointmentOpen(true);
                      }}
                      className="lux-underline hover:text-[#0B1F3A]"
                    >
                      Book a Private Diamond Viewing
                    </button>
                  </li>
                </ul>
              </div>

              <div className="col-span-7">
                <Link
                  href="/collections/loose-natural-diamonds"
                  onClick={() => setOpenMenu(null)}
                  className="group block overflow-hidden bg-[#0B1F3A] text-white"
                >
                  <div className="aspect-[21/9] overflow-hidden">
                    <img
                      src="/images/diamond-vault.jpg"
                      alt="Loose natural diamonds in folded white gemologist paper"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex items-center justify-between px-5 py-3.5 text-xs">
                    <span className="font-serif text-lg tracking-wide text-white">
                      Certified Natural Stones · Botswana &amp; Antwerp
                    </span>
                    <span className="border-b border-[#B39359] pb-0.5 text-[11px] uppercase tracking-[0.14em] text-[#E6D6B8]">
                      Enter Vault
                    </span>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      <div className="flex-1 bg-white">{children}</div>

      {/* Flagship Midnight Dark Blue Footer */}
      <footer className="bg-[#0B1F3A] pt-16 pb-6 text-white lg:pb-8">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-6 md:grid-cols-12 lg:px-10">
          <div className="md:col-span-4">
            <div className="font-serif text-2xl uppercase tracking-[0.42em] text-white">
              ZAYNAH
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/75">
              Bold simplicity, ethical natural diamonds, and deeply personal heirlooms crafted in New York City.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="mt-6 flex max-w-sm gap-0">
              <label htmlFor="footer-newsletter" className="sr-only">
                Email address
              </label>
              <input
                id="footer-newsletter"
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Join our private list"
                className="flex-1 border border-white/25 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-white/55 focus:border-[#B39359] focus:outline-none"
              />
              <button
                type="submit"
                disabled={newsletterStatus === 'loading'}
                className="bg-[#0F3D2E] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#164F3C] whitespace-nowrap shrink-0"
              >
                {newsletterStatus === 'loading' ? '…' : 'Join'}
              </button>
            </form>
            {newsletterMessage && (
              <p className={`mt-2 text-xs ${newsletterStatus === 'error' ? 'text-[#FCA5A5]' : 'text-[#E6D6B8]'}`}>
                {newsletterMessage}
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-8 text-xs text-white/75 sm:grid-cols-4 md:col-span-8">
            <div>
              <div className="mb-3.5 font-medium uppercase tracking-[0.16em] text-[#E6D6B8]">Collections</div>
              <ul className="space-y-2.5">
                {PRIMARY_COLLECTIONS.map((c) => (
                  <li key={c.slug}>
                    <Link href={`/collections/${c.slug}`} className="transition-colors hover:text-white">
                      {c.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/collections" className="transition-colors hover:text-white">
                    Shop All
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <div className="mb-3.5 font-medium uppercase tracking-[0.16em] text-[#E6D6B8]">Bridal</div>
              <ul className="space-y-2.5">
                {BRIDAL_NAV_LINKS.map((l) => (
                  <li key={l.slug}>
                    <Link href={`/collections/${l.slug}`} className="transition-colors hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="mb-3.5 font-medium uppercase tracking-[0.16em] text-[#E6D6B8]">Experience</div>
              <ul className="space-y-2.5">
                <li><Link href="/designer" className="transition-colors hover:text-white">3D Ring Designer</Link></li>
                <li><Link href="/search" className="transition-colors hover:text-white">Search Archive</Link></li>
                <li><Link href="/guides" className="transition-colors hover:text-white">Product Guides</Link></li>
                <li><Link href="/collections/loose-natural-diamonds" className="transition-colors hover:text-white">The Diamond Vault</Link></li>
                <li><Link href="/account" className="transition-colors hover:text-white">My Account</Link></li>
                <li><Link href="/collections/personalizable" className="transition-colors hover:text-white">Personalizable</Link></li>
                <li>
                  <button type="button" onClick={() => setAppointmentOpen(true)} className="transition-colors hover:text-white">
                    Book Appointment
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <div className="mb-3.5 font-medium uppercase tracking-[0.16em] text-[#E6D6B8]">NYC Showroom</div>
              <ul className="space-y-2.5">
                <li>142 Mercer Street</li>
                <li>New York, NY 10012</li>
                <li>Tue–Sat · By Appointment</li>
                <li>atelier@zaynah.com</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-14 flex max-w-[1440px] flex-col items-start justify-between gap-2 border-t border-white/15 px-6 pt-6 text-xs text-white/65 sm:flex-row sm:items-center lg:px-10">
          <span>© 2026 ZAYNAH. All rights reserved.</span>
          <span>Ethically Sourced Natural Diamonds · Recycled 18k Gold &amp; Platinum</span>
        </div>

        {/* Monumental Footer Wordmark */}
        <div
          aria-hidden="true"
          className="mt-8 w-full overflow-hidden px-3 text-center select-none lg:mt-10 lg:px-6"
        >
          <div className="font-serif text-[clamp(4.25rem,21vw,21rem)] font-bold uppercase leading-[0.82] tracking-[0.04em] text-white whitespace-nowrap">
            ZAYNAH
          </div>
        </div>
      </footer>

      <SearchDrawer />
      <CartCheckoutDrawer
        open={bagOpen}
        onClose={() => setBagOpen(false)}
        items={cart}
        onUpdateQty={updateQty}
        onRemoveItem={removeItem}
      />
      <ProductDetailModal />
      <JournalModal story={activeStory} onClose={() => setActiveStory(null)} />
      <AppointmentModal />
    </div>
  );
}
