'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Building2,
  CheckCircle2,
  ChevronDown,
  CreditCard,
  Landmark,
  Lock,
  Minus,
  Plus,
  Printer,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Trash2,
  Truck,
} from 'lucide-react';
import { formatCurrency } from '@/lib/catalog';
import {
  AffirmMark,
  AirwallexMark,
  AllPaymentMarksBar,
  ApplePayMark,
  BankWireMark,
  COUNTRIES,
  CardNetworkRow,
  GooglePayMark,
  KlarnaMark,
  LinkPayMark,
  PAYMENT_METHODS,
  PayPalMark,
  StripeMark,
  type PaymentMethodId,
} from '@/components/PaymentBrandMarks';
import { useStore } from '@/lib/store-context';

interface OrderReceipt {
  orderRef: string;
  totalUsd: number;
  estimatedDispatch: string;
  emailSent: boolean;
  customerEmail: string;
  deliveryMethod: 'courier' | 'showroom';
  paymentMethod: PaymentMethodId;
  paymentStatus: string;
  shippingSummary: string;
  items: Array<{
    title: string;
    subtitle: string;
    quantity: number;
    unitPrice: number;
  }>;
}

function splitName(fullName: string) {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return { firstName: '', lastName: '' };
  if (parts.length === 1) return { firstName: parts[0], lastName: '' };
  return {
    firstName: parts[0],
    lastName: parts.slice(1).join(' '),
  };
}

function renderMethodLogo(id: PaymentMethodId) {
  switch (id) {
    case 'card':
      return <CardNetworkRow />;
    case 'apple_pay':
      return <ApplePayMark />;
    case 'google_pay':
      return <GooglePayMark />;
    case 'link':
      return <LinkPayMark />;
    case 'paypal':
      return <PayPalMark />;
    case 'affirm':
      return <AffirmMark />;
    case 'klarna':
      return <KlarnaMark />;
    case 'bank_wire':
      return <BankWireMark />;
  }
}

export default function CheckoutPage() {
  const {
    cart,
    updateQty,
    removeItem,
    clearCart,
    accountProfile,
    setAppointmentOpen,
  } = useStore();

  const [deliveryMethod, setDeliveryMethod] = useState<'courier' | 'showroom'>('courier');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodId>('card');
  const [billingSameAsShipping, setBillingSameAsShipping] = useState(true);
  const [promoOpen, setPromoOpen] = useState(false);
  const [promoCode, setPromoCode] = useState('');
  const [promoMessage, setPromoMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);

  const [form, setForm] = useState(() => {
    const { firstName, lastName } = splitName(accountProfile?.name || '');
    return {
      firstName,
      lastName,
      email: accountProfile?.email || '',
      phone: '',
      company: '',
      addressLine1: '',
      addressLine2: '',
      city: '',
      stateProvince: '',
      postalCode: '',
      country: 'United States',
      deliveryInstructions: '',
      giftNote: '',
      marketingOptIn: false,
      cardholderName: accountProfile?.name || '',
    };
  });

  const [billing, setBilling] = useState({
    fullName: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    stateProvince: '',
    postalCode: '',
    country: 'United States',
  });

  const subtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const monthlyEstimate = Math.max(1, Math.ceil(subtotal / 12));
  const selectedMethodMeta =
    PAYMENT_METHODS.find((m) => m.id === paymentMethod) ?? PAYMENT_METHODS[0];

  function handleApplyPromo() {
    if (!promoCode.trim()) {
      setPromoMessage('Enter a private client or gift code.');
      return;
    }
    setPromoMessage('No active credit or invitation code matched this entry.');
  }

  function handleExpressSelect(method: 'apple_pay' | 'google_pay' | 'link') {
    setPaymentMethod(method);
    const el = document.getElementById('payment-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  async function handleSubmitOrder(e: React.FormEvent) {
    e.preventDefault();
    if (cart.length === 0) return;

    setError(null);
    setSubmitting(true);

    const fullName = `${form.firstName} ${form.lastName}`.trim();
    const customerPayload =
      deliveryMethod === 'showroom'
        ? {
            fullName,
            firstName: form.firstName.trim(),
            lastName: form.lastName.trim(),
            email: form.email.trim(),
            phone: form.phone.trim(),
            company: form.company.trim(),
            address: '142 Mercer Street (Showroom Collection)',
            addressLine2: '',
            city: 'New York',
            stateProvince: 'NY',
            postalCode: '10012',
            country: 'United States',
            deliveryInstructions: form.deliveryInstructions.trim(),
            giftNote: form.giftNote.trim(),
            marketingOptIn: form.marketingOptIn,
          }
        : {
            fullName,
            firstName: form.firstName.trim(),
            lastName: form.lastName.trim(),
            email: form.email.trim(),
            phone: form.phone.trim(),
            company: form.company.trim(),
            address: form.addressLine1.trim(),
            addressLine2: form.addressLine2.trim(),
            city: form.city.trim(),
            stateProvince: form.stateProvince.trim(),
            postalCode: form.postalCode.trim(),
            country: form.country,
            deliveryInstructions: form.deliveryInstructions.trim(),
            giftNote: form.giftNote.trim(),
            marketingOptIn: form.marketingOptIn,
          };

    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer: customerPayload,
          deliveryMethod,
          paymentMethod,
          billingSameAsShipping,
          billingAddress: billingSameAsShipping ? undefined : billing,
          items: cart.map((item) => ({
            kind: item.kind,
            title: item.title,
            subtitle: item.subtitle,
            quantity: item.quantity,
            productId: item.productId,
            ringConfig: item.ringConfig,
          })),
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        setError(data.error || 'Please review your delivery and billing details.');
        return;
      }

      setReceipt({
        orderRef: data.orderRef,
        totalUsd: data.totalUsd,
        estimatedDispatch: data.estimatedDispatch,
        emailSent: Boolean(data.emailSent),
        customerEmail: form.email,
        deliveryMethod,
        paymentMethod,
        paymentStatus: data.paymentStatus,
        shippingSummary: data.shippingSummary,
        items: Array.isArray(data.items) ? data.items : [],
      });
      clearCart();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch {
      setError('We could not complete your request right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  /* Confirmation Screen */
  if (receipt) {
    const methodMeta =
      PAYMENT_METHODS.find((m) => m.id === receipt.paymentMethod) ?? PAYMENT_METHODS[0];
    const statusLabel =
      receipt.paymentStatus === 'awaiting_wire_transfer'
        ? 'Awaiting Bank Wire · Lot Held for 72 Hours'
        : receipt.paymentStatus === 'payment_initiated'
          ? 'Payment Authorized · Processing'
          : 'Order Confirmed · Payment Link Issued';

    return (
      <main className="bg-white">
        <div className="mx-auto max-w-[1440px] px-6 py-14 lg:px-10 lg:py-20">
          <div className="grid grid-cols-1 overflow-hidden border border-[#E2E6E4] lg:grid-cols-12">
            <div className="flex flex-col justify-center p-8 lg:col-span-7 lg:p-14">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#EEF3F1] text-[#0F3D2E]">
                <CheckCircle2 className="h-6 w-6" strokeWidth={1.5} />
              </div>

              <p className="mt-6 text-[11px] font-medium uppercase tracking-[0.22em] text-[#0F3D2E]">
                Order Confirmed · {receipt.orderRef}
              </p>
              <h1 className="mt-2 font-serif text-4xl font-normal leading-tight text-[#111820] lg:text-5xl">
                Thank you for your order.
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#525C64]">
                {receipt.emailSent
                  ? `A formal confirmation and itemized receipt have been emailed to ${receipt.customerEmail}.`
                  : `Your confirmation and itemized receipt have been prepared for ${receipt.customerEmail}.`}{' '}
                {receipt.deliveryMethod === 'showroom'
                  ? 'Our SoHo team will confirm your private inspection and collection time at 142 Mercer Street.'
                  : `Estimated insured express dispatch: ${receipt.estimatedDispatch}.`}
              </p>

              {/* Structured Receipt Details */}
              <div className="mt-8 grid grid-cols-1 gap-5 border-y border-[#E2E6E4] py-6 sm:grid-cols-2">
                <div>
                  <div className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#525C64]">
                    Payment Method
                  </div>
                  <div className="mt-2 flex items-center gap-2.5">
                    {renderMethodLogo(receipt.paymentMethod)}
                  </div>
                  <div className="mt-1.5 text-xs text-[#0B1F3A]">{methodMeta.label}</div>
                  <div className="mt-0.5 text-[11px] text-[#0F3D2E]">{statusLabel}</div>
                </div>
                <div>
                  <div className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#525C64]">
                    {receipt.deliveryMethod === 'showroom' ? 'Showroom Collection' : 'Insured Delivery To'}
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#111820]">
                    {receipt.shippingSummary}
                  </p>
                </div>
              </div>

              {receipt.items.length > 0 && (
                <div className="mt-6 space-y-2.5 border-b border-[#E2E6E4] pb-6">
                  <div className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#525C64]">
                    Items Reserved
                  </div>
                  {receipt.items.map((item, idx) => (
                    <div key={`${item.title}-${idx}`} className="flex items-baseline justify-between gap-4 text-xs">
                      <span className="text-[#111820]">
                        {item.title} <span className="text-[#525C64]">× {item.quantity}</span>
                      </span>
                      <span className="text-[#111820] tabular-nums">
                        {formatCurrency(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                  ))}
                  <div className="flex items-baseline justify-between pt-3 text-sm font-medium text-[#111820]">
                    <span>Total</span>
                    <span className="font-serif text-2xl font-normal tabular-nums">
                      {formatCurrency(receipt.totalUsd)}
                    </span>
                  </div>
                </div>
              )}

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/collections"
                  className="bg-[#0F3D2E] px-8 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#164F3C]"
                >
                  Continue Shopping
                </Link>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 border border-[#0B1F3A] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.14em] text-[#0B1F3A] transition-colors hover:bg-[#0B1F3A] hover:text-white"
                >
                  <Printer className="h-3.5 w-3.5" strokeWidth={1.5} />
                  <span>Print Receipt</span>
                </button>
              </div>
            </div>

            <div className="relative min-h-[380px] overflow-hidden bg-[#0B1F3A] lg:col-span-5 lg:min-h-[600px]">
              <img
                src="/assets/aistudio/4_a8f56cc8.jpeg"
                alt="Editorial portrait representing ZAYNAH luxury packaging and presentation"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/82 via-transparent to-transparent"
              />
              <div className="absolute right-8 bottom-8 left-8 text-white">
                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#E6D6B8]">
                  ZAYNAH Client Care
                </p>
                <p className="mt-1 font-serif text-2xl font-normal">
                  Delivered sealed with GIA dossier &amp; 90-day complimentary resizing.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    );
  }

  /* Empty Bag State */
  if (cart.length === 0) {
    return (
      <main className="bg-white">
        <div className="mx-auto max-w-[1440px] px-6 py-20 lg:px-10 lg:py-28">
          <div className="mx-auto max-w-xl text-center">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#EEF3F1] text-[#0F3D2E]">
              <ShoppingBag className="h-7 w-7" strokeWidth={1.25} />
            </div>
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#0F3D2E]">
              Secure Checkout
            </p>
            <h1 className="mt-2 font-serif text-4xl font-normal text-[#111820] lg:text-5xl">
              Your bag is empty.
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#525C64]">
              Explore Bridal, Fine Jewelry, and Loose Natural Diamonds — or design a custom ring in our 3D Studio to begin checkout.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-5">
              <Link
                href="/collections"
                className="bg-[#0F3D2E] px-8 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#164F3C]"
              >
                Explore Collections
              </Link>
              <Link
                href="/designer"
                className="border border-[#0B1F3A] px-8 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#0B1F3A] transition-colors hover:bg-[#0B1F3A] hover:text-white"
              >
                3D Ring Designer
              </Link>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-white">
      {/* Minimal Encrypted Checkout Ribbon */}
      <div className="border-b border-[#E2E6E4] bg-[#F8FAF9]">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-6 py-3.5 lg:px-10">
          <Link
            href="/collections"
            className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#111820] hover:text-[#0F3D2E]"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>Return to Storefront</span>
          </Link>

          <div className="flex items-center gap-3 text-[11px] text-[#0B1F3A]">
            <Lock className="h-3.5 w-3.5 text-[#0F3D2E]" strokeWidth={1.5} />
            <span className="uppercase tracking-[0.12em]">Encrypted 256-Bit Checkout</span>
            <span className="hidden text-[#CBD3CF] sm:inline">·</span>
            <span className="hidden items-center gap-2 sm:inline-flex">
              <StripeMark />
              <span className="text-[#CBD3CF]">/</span>
              <AirwallexMark />
            </span>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-6 pt-10 pb-24 lg:px-10 lg:pt-12">
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[#0B1F3A] pb-6 md:flex-row md:items-end">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#0F3D2E]">
              ZAYNAH Checkout
            </p>
            <h1 className="mt-1 font-serif text-4xl font-normal text-[#111820] lg:text-5xl">
              Delivery &amp; payment
            </h1>
          </div>
          <div className="flex items-center gap-5 text-[11px] uppercase tracking-[0.13em] text-[#525C64]">
            <span className="text-[#0F3D2E]">01 Contact</span>
            <span>→</span>
            <span className="text-[#0F3D2E]">02 Delivery</span>
            <span>→</span>
            <span className="text-[#0B1F3A]">03 Payment</span>
          </div>
        </div>

        <form
          id="zaynah-checkout-form"
          onSubmit={handleSubmitOrder}
          className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16"
        >
          {/* Left Column: Simple, Sophisticated Checkout Flow */}
          <div className="space-y-12 lg:col-span-7">
            {error && (
              <div className="border border-[#B34E3C] bg-[#FDF4F2] px-5 py-4 text-sm text-[#8E3526]">
                {error}
              </div>
            )}

            {/* Express Wallet Row */}
            <section>
              <div className="mb-3 text-center text-[10px] font-medium uppercase tracking-[0.2em] text-[#525C64]">
                Express Checkout
              </div>
              <div className="grid grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => handleExpressSelect('apple_pay')}
                  className={`flex h-12 items-center justify-center rounded-[4px] border bg-[#111820] transition-opacity hover:opacity-90 ${
                    paymentMethod === 'apple_pay' ? 'ring-2 ring-[#0F3D2E] ring-offset-2' : 'border-[#111820]'
                  }`}
                >
                  <ApplePayMark dark />
                </button>
                <button
                  type="button"
                  onClick={() => handleExpressSelect('google_pay')}
                  className={`flex h-12 items-center justify-center rounded-[4px] border bg-white transition-colors hover:bg-[#F8FAF9] ${
                    paymentMethod === 'google_pay' ? 'border-[#0F3D2E] ring-2 ring-[#0F3D2E] ring-offset-2' : 'border-[#D4DAD7]'
                  }`}
                >
                  <GooglePayMark />
                </button>
                <button
                  type="button"
                  onClick={() => handleExpressSelect('link')}
                  className={`flex h-12 items-center justify-center rounded-[4px] border bg-[#00D66F] transition-opacity hover:opacity-92 ${
                    paymentMethod === 'link' ? 'border-[#0F3D2E] ring-2 ring-[#0F3D2E] ring-offset-2' : 'border-[#00D66F]'
                  }`}
                >
                  <LinkPayMark />
                </button>
              </div>
              <div className="mt-6 flex items-center gap-4 text-[10px] uppercase tracking-[0.18em] text-[#8C9691]">
                <span className="h-px flex-1 bg-[#E2E6E4]" />
                <span>Or continue below</span>
                <span className="h-px flex-1 bg-[#E2E6E4]" />
              </div>
            </section>

            {/* 01 · Contact Information */}
            <section>
              <div className="mb-6 flex items-baseline gap-3 border-b border-[#E2E6E4] pb-3">
                <span className="text-xs font-medium text-[#0F3D2E] tabular-nums">01</span>
                <h2 className="font-serif text-2xl font-normal text-[#111820] lg:text-3xl">
                  Contact information
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="co-email" className="mb-2 block text-[11px] font-medium uppercase tracking-[0.13em] text-[#111820]">
                    Email Address *
                  </label>
                  <input
                    id="co-email"
                    type="email"
                    required
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@domain.com"
                    className="w-full border border-[#D4DAD7] bg-white px-4 py-3 text-sm text-[#111820] placeholder:text-[#98A19D] focus:border-[#0F3D2E] focus:outline-none"
                  />
                  <p className="mt-1.5 text-[11px] text-[#525C64]">
                    For order confirmation, GIA dossiers, and courier tracking.
                  </p>
                </div>

                <div>
                  <label htmlFor="co-phone" className="mb-2 block text-[11px] font-medium uppercase tracking-[0.13em] text-[#111820]">
                    Mobile Phone *
                  </label>
                  <input
                    id="co-phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+1 (212) 555-0194"
                    className="w-full border border-[#D4DAD7] bg-white px-4 py-3 text-sm text-[#111820] placeholder:text-[#98A19D] focus:border-[#0F3D2E] focus:outline-none"
                  />
                  <p className="mt-1.5 text-[11px] text-[#525C64]">
                    Required by insured couriers for adult signature delivery.
                  </p>
                </div>
              </div>

              <label className="mt-5 flex cursor-pointer items-center gap-3 text-xs text-[#525C64]">
                <input
                  type="checkbox"
                  checked={form.marketingOptIn}
                  onChange={(e) => setForm({ ...form, marketingOptIn: e.target.checked })}
                  className="h-4 w-4 accent-[#0F3D2E]"
                />
                <span>Receive private collection previews and Diamond Vault release notices.</span>
              </label>
            </section>

            {/* 02 · Delivery Method & Complete Shipping Address */}
            <section>
              <div className="mb-6 flex items-baseline gap-3 border-b border-[#E2E6E4] pb-3">
                <span className="text-xs font-medium text-[#0F3D2E] tabular-nums">02</span>
                <h2 className="font-serif text-2xl font-normal text-[#111820] lg:text-3xl">
                  Delivery details
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setDeliveryMethod('courier')}
                  className={`flex flex-col items-start border p-5 text-left transition-colors ${
                    deliveryMethod === 'courier'
                      ? 'border-[#0F3D2E] bg-[#EEF3F1]/55'
                      : 'border-[#E2E6E4] bg-white hover:border-[#8C9691]'
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <Truck className={`h-5 w-5 ${deliveryMethod === 'courier' ? 'text-[#0F3D2E]' : 'text-[#525C64]'}`} strokeWidth={1.5} />
                    <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#0F3D2E]">
                      Free · Insured
                    </span>
                  </div>
                  <div className="mt-3 font-serif text-xl text-[#111820]">
                    Insured Express Courier
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#525C64]">
                    FedEx Priority / DHL Express · Discreet box · Adult signature required.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setDeliveryMethod('showroom')}
                  className={`flex flex-col items-start border p-5 text-left transition-colors ${
                    deliveryMethod === 'showroom'
                      ? 'border-[#0B1F3A] bg-[#EEF2F7]/70'
                      : 'border-[#E2E6E4] bg-white hover:border-[#8C9691]'
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <Building2 className={`h-5 w-5 ${deliveryMethod === 'showroom' ? 'text-[#0B1F3A]' : 'text-[#525C64]'}`} strokeWidth={1.5} />
                    <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#0B1F3A]">
                      SoHo, NYC
                    </span>
                  </div>
                  <div className="mt-3 font-serif text-xl text-[#111820]">
                    Showroom Collection
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#525C64]">
                    Private appointment &amp; loupe inspection at 142 Mercer Street.
                  </p>
                </button>
              </div>

              <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="co-fname" className="mb-2 block text-[11px] font-medium uppercase tracking-[0.13em] text-[#111820]">
                    First Name *
                  </label>
                  <input
                    id="co-fname"
                    required
                    autoComplete="given-name"
                    value={form.firstName}
                    onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                    placeholder="Clara"
                    className="w-full border border-[#D4DAD7] bg-white px-4 py-3 text-sm text-[#111820] placeholder:text-[#98A19D] focus:border-[#0F3D2E] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="co-lname" className="mb-2 block text-[11px] font-medium uppercase tracking-[0.13em] text-[#111820]">
                    Last Name *
                  </label>
                  <input
                    id="co-lname"
                    required
                    autoComplete="family-name"
                    value={form.lastName}
                    onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                    placeholder="Vance"
                    className="w-full border border-[#D4DAD7] bg-white px-4 py-3 text-sm text-[#111820] placeholder:text-[#98A19D] focus:border-[#0F3D2E] focus:outline-none"
                  />
                </div>
              </div>

              {deliveryMethod === 'courier' && (
                <div className="mt-5 space-y-5">
                  <div>
                    <label htmlFor="co-company" className="mb-2 block text-[11px] font-medium uppercase tracking-[0.13em] text-[#111820]">
                      Company / Building Name <span className="font-normal text-[#8C9691]">(Optional)</span>
                    </label>
                    <input
                      id="co-company"
                      autoComplete="organization"
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      placeholder="Vance Architecture Studio"
                      className="w-full border border-[#D4DAD7] bg-white px-4 py-3 text-sm text-[#111820] placeholder:text-[#98A19D] focus:border-[#0F3D2E] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="co-addr1" className="mb-2 block text-[11px] font-medium uppercase tracking-[0.13em] text-[#111820]">
                      Street Address *
                    </label>
                    <input
                      id="co-addr1"
                      required
                      autoComplete="address-line1"
                      value={form.addressLine1}
                      onChange={(e) => setForm({ ...form, addressLine1: e.target.value })}
                      placeholder="142 Mercer Street"
                      className="w-full border border-[#D4DAD7] bg-white px-4 py-3 text-sm text-[#111820] placeholder:text-[#98A19D] focus:border-[#0F3D2E] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="co-addr2" className="mb-2 block text-[11px] font-medium uppercase tracking-[0.13em] text-[#111820]">
                      Apartment, Suite, Floor <span className="font-normal text-[#8C9691]">(Optional)</span>
                    </label>
                    <input
                      id="co-addr2"
                      autoComplete="address-line2"
                      value={form.addressLine2}
                      onChange={(e) => setForm({ ...form, addressLine2: e.target.value })}
                      placeholder="Apt 4B"
                      className="w-full border border-[#D4DAD7] bg-white px-4 py-3 text-sm text-[#111820] placeholder:text-[#98A19D] focus:border-[#0F3D2E] focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="co-city" className="mb-2 block text-[11px] font-medium uppercase tracking-[0.13em] text-[#111820]">
                        City *
                      </label>
                      <input
                        id="co-city"
                        required
                        autoComplete="address-level2"
                        value={form.city}
                        onChange={(e) => setForm({ ...form, city: e.target.value })}
                        placeholder="New York"
                        className="w-full border border-[#D4DAD7] bg-white px-4 py-3 text-sm text-[#111820] placeholder:text-[#98A19D] focus:border-[#0F3D2E] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="co-state" className="mb-2 block text-[11px] font-medium uppercase tracking-[0.13em] text-[#111820]">
                        State / Province *
                      </label>
                      <input
                        id="co-state"
                        required
                        autoComplete="address-level1"
                        value={form.stateProvince}
                        onChange={(e) => setForm({ ...form, stateProvince: e.target.value })}
                        placeholder="NY"
                        className="w-full border border-[#D4DAD7] bg-white px-4 py-3 text-sm text-[#111820] placeholder:text-[#98A19D] focus:border-[#0F3D2E] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="co-zip" className="mb-2 block text-[11px] font-medium uppercase tracking-[0.13em] text-[#111820]">
                        Postal / ZIP Code *
                      </label>
                      <input
                        id="co-zip"
                        required
                        autoComplete="postal-code"
                        value={form.postalCode}
                        onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
                        placeholder="10012"
                        className="w-full border border-[#D4DAD7] bg-white px-4 py-3 text-sm text-[#111820] placeholder:text-[#98A19D] focus:border-[#0F3D2E] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="co-country" className="mb-2 block text-[11px] font-medium uppercase tracking-[0.13em] text-[#111820]">
                        Country / Region *
                      </label>
                      <select
                        id="co-country"
                        autoComplete="country-name"
                        value={form.country}
                        onChange={(e) => setForm({ ...form, country: e.target.value })}
                        className="w-full border border-[#D4DAD7] bg-white px-4 py-3 text-sm text-[#111820] focus:border-[#0F3D2E] focus:outline-none"
                      >
                        {COUNTRIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="co-instructions" className="mb-2 block text-[11px] font-medium uppercase tracking-[0.13em] text-[#111820]">
                      Courier Instructions / Gate Code <span className="font-normal text-[#8C9691]">(Optional)</span>
                    </label>
                    <input
                      id="co-instructions"
                      value={form.deliveryInstructions}
                      onChange={(e) => setForm({ ...form, deliveryInstructions: e.target.value })}
                      placeholder="Concierge desk open 8am–8pm · Discreet signature request"
                      className="w-full border border-[#D4DAD7] bg-white px-4 py-3 text-sm text-[#111820] placeholder:text-[#98A19D] focus:border-[#0F3D2E] focus:outline-none"
                    />
                  </div>
                </div>
              )}

              <div className="mt-5">
                <label htmlFor="co-note" className="mb-2 block text-[11px] font-medium uppercase tracking-[0.13em] text-[#111820]">
                  Complimentary Gift Note <span className="font-normal text-[#8C9691]">(Optional)</span>
                </label>
                <textarea
                  id="co-note"
                  rows={2}
                  maxLength={240}
                  value={form.giftNote}
                  onChange={(e) => setForm({ ...form, giftNote: e.target.value })}
                  placeholder="Hand-inscribed on archival cotton stationery inside your presentation box."
                  className="w-full border border-[#D4DAD7] bg-white px-4 py-3 text-sm text-[#111820] placeholder:text-[#98A19D] focus:border-[#0F3D2E] focus:outline-none"
                />
                <div className="mt-1 text-right text-[10px] text-[#525C64] tabular-nums">
                  {form.giftNote.length}/240
                </div>
              </div>
            </section>

            {/* 03 · Payment Method & Billing Address */}
            <section id="payment-section">
              <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E2E6E4] pb-3">
                <div className="flex items-baseline gap-3">
                  <span className="text-xs font-medium text-[#0B1F3A] tabular-nums">03</span>
                  <h2 className="font-serif text-2xl font-normal text-[#111820] lg:text-3xl">
                    Payment &amp; billing
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[11px] text-[#525C64]">
                  <Lock className="h-3.5 w-3.5 text-[#0F3D2E]" strokeWidth={1.5} />
                  <span>PCI DSS Level 1 Tokenized</span>
                </span>
              </div>

              <div className="divide-y divide-[#E2E6E4] border border-[#D4DAD7]">
                {PAYMENT_METHODS.map((method) => {
                  const selected = paymentMethod === method.id;
                  return (
                    <div
                      key={method.id}
                      className={`transition-colors ${selected ? 'bg-[#F8FAF9]' : 'bg-white'}`}
                    >
                      <button
                        type="button"
                        onClick={() => setPaymentMethod(method.id)}
                        className="flex w-full flex-col justify-between gap-3 px-5 py-4 text-left sm:flex-row sm:items-center"
                      >
                        <div className="flex items-center gap-3.5">
                          <span
                            className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                              selected ? 'border-[#0F3D2E]' : 'border-[#8C9691]'
                            }`}
                          >
                            {selected && <span className="h-2 w-2 rounded-full bg-[#0F3D2E]" />}
                          </span>
                          <span className="text-sm font-medium text-[#111820]">
                            {method.label}
                          </span>
                          {method.id === 'affirm' && (
                            <span className="hidden text-[11px] text-[#0F3D2E] sm:inline tabular-nums">
                              From {formatCurrency(monthlyEstimate)}/mo
                            </span>
                          )}
                        </div>
                        <div className="pl-7 sm:pl-0">{renderMethodLogo(method.id)}</div>
                      </button>

                      {selected && (
                        <div className="border-t border-[#E2E6E4] bg-white px-5 py-5 pl-5 sm:pl-12">
                          <p className="text-xs leading-relaxed text-[#525C64]">
                            {method.description}
                          </p>

                          {method.id === 'card' && (
                            <div className="mt-4 space-y-4">
                              <div>
                                <label
                                  htmlFor="co-cardholder"
                                  className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.12em] text-[#111820]"
                                >
                                  Name on Card
                                </label>
                                <input
                                  id="co-cardholder"
                                  value={form.cardholderName}
                                  onChange={(e) => setForm({ ...form, cardholderName: e.target.value })}
                                  placeholder="CLARA VANCE"
                                  className="w-full border border-[#D4DAD7] bg-white px-4 py-2.5 text-sm text-[#111820] placeholder:text-[#98A19D] focus:border-[#0F3D2E] focus:outline-none"
                                />
                              </div>

                              <div className="flex flex-col gap-2 border border-dashed border-[#0B1F3A]/30 bg-[#EEF2F7]/50 p-4 text-xs text-[#0B1F3A]">
                                <div className="flex items-center justify-between gap-2">
                                  <span className="inline-flex items-center gap-2 font-medium">
                                    <CreditCard className="h-4 w-4 text-[#0B1F3A]" strokeWidth={1.5} />
                                    <span>Encrypted Card Element Ready</span>
                                  </span>
                                  <span className="inline-flex items-center gap-1.5">
                                    <StripeMark />
                                    <span className="text-[#CBD3CF]">|</span>
                                    <AirwallexMark />
                                  </span>
                                </div>
                                <p className="text-[11px] leading-relaxed text-[#525C64]">
                                  For maximum security, raw card numbers never touch ZAYNAH servers. Live card entry mounts directly via Stripe Elements or Airwallex Hosted Fields once your merchant keys are active.
                                </p>
                              </div>
                            </div>
                          )}

                          {method.id === 'bank_wire' && (
                            <div className="mt-4 flex items-start gap-3 border border-[#0B1F3A]/20 bg-[#EEF2F7]/50 p-4 text-xs text-[#525C64]">
                              <Landmark className="mt-0.5 h-4 w-4 shrink-0 text-[#0B1F3A]" strokeWidth={1.5} />
                              <p className="leading-relaxed">
                                Upon order placement, your selected stone(s) are locked for 72 hours and complete ACH, SWIFT, or SEPA wire instructions are dispatched with your order reference number.
                              </p>
                            </div>
                          )}

                          {(method.id === 'affirm' || method.id === 'klarna') && (
                            <div className="mt-4 flex items-center justify-between border border-[#E2E6E4] bg-[#F8FAF9] px-4 py-3 text-xs text-[#111820]">
                              <span>Estimated 12-month installment</span>
                              <span className="font-serif text-lg tabular-nums">
                                {formatCurrency(monthlyEstimate)} / mo
                              </span>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Billing Address Toggle */}
              <div className="mt-6">
                <label className="flex cursor-pointer items-center gap-3 text-xs font-medium text-[#111820]">
                  <input
                    type="checkbox"
                    checked={billingSameAsShipping}
                    onChange={(e) => setBillingSameAsShipping(e.target.checked)}
                    className="h-4 w-4 accent-[#0F3D2E]"
                  />
                  <span>Billing address is the same as delivery address</span>
                </label>

                {!billingSameAsShipping && (
                  <div className="mt-5 space-y-4 border border-[#E2E6E4] bg-[#F8FAF9] p-5">
                    <div>
                      <label htmlFor="bill-name" className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.12em] text-[#111820]">
                        Billing Full Name *
                      </label>
                      <input
                        id="bill-name"
                        required
                        value={billing.fullName}
                        onChange={(e) => setBilling({ ...billing, fullName: e.target.value })}
                        placeholder="Clara Vance"
                        className="w-full border border-[#D4DAD7] bg-white px-4 py-2.5 text-sm text-[#111820] focus:border-[#0F3D2E] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="bill-addr1" className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.12em] text-[#111820]">
                        Billing Street Address *
                      </label>
                      <input
                        id="bill-addr1"
                        required
                        value={billing.addressLine1}
                        onChange={(e) => setBilling({ ...billing, addressLine1: e.target.value })}
                        placeholder="142 Mercer Street"
                        className="w-full border border-[#D4DAD7] bg-white px-4 py-2.5 text-sm text-[#111820] focus:border-[#0F3D2E] focus:outline-none"
                      />
                    </div>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <input
                        required
                        aria-label="Billing city"
                        value={billing.city}
                        onChange={(e) => setBilling({ ...billing, city: e.target.value })}
                        placeholder="City *"
                        className="w-full border border-[#D4DAD7] bg-white px-4 py-2.5 text-sm text-[#111820] focus:border-[#0F3D2E] focus:outline-none"
                      />
                      <input
                        required
                        aria-label="Billing state or province"
                        value={billing.stateProvince}
                        onChange={(e) => setBilling({ ...billing, stateProvince: e.target.value })}
                        placeholder="State / Province *"
                        className="w-full border border-[#D4DAD7] bg-white px-4 py-2.5 text-sm text-[#111820] focus:border-[#0F3D2E] focus:outline-none"
                      />
                    </div>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <input
                        required
                        aria-label="Billing postal code"
                        value={billing.postalCode}
                        onChange={(e) => setBilling({ ...billing, postalCode: e.target.value })}
                        placeholder="Postal / ZIP Code *"
                        className="w-full border border-[#D4DAD7] bg-white px-4 py-2.5 text-sm text-[#111820] focus:border-[#0F3D2E] focus:outline-none"
                      />
                      <select
                        aria-label="Billing country"
                        value={billing.country}
                        onChange={(e) => setBilling({ ...billing, country: e.target.value })}
                        className="w-full border border-[#D4DAD7] bg-white px-4 py-2.5 text-sm text-[#111820] focus:border-[#0F3D2E] focus:outline-none"
                      >
                        {COUNTRIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                )}
              </div>
            </section>
          </div>

          {/* Right Column: Sticky Luxury Order Summary */}
          <aside className="lg:col-span-5">
            <div className="border border-[#E2E6E4] bg-[#F8FAF9] p-6 lg:sticky lg:top-24 lg:p-8">
              <div className="flex items-baseline justify-between border-b border-[#0B1F3A] pb-4">
                <h2 className="font-serif text-2xl font-normal text-[#111820]">
                  Order summary
                </h2>
                <span className="text-xs text-[#525C64] tabular-nums">
                  {itemCount} {itemCount === 1 ? 'piece' : 'pieces'}
                </span>
              </div>

              <div className="max-h-[380px] divide-y divide-[#E2E6E4] overflow-y-auto pr-1">
                {cart.map((item) => (
                  <div key={item.id} className="flex gap-4 py-5">
                    <img
                      src={item.image}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="h-24 w-24 shrink-0 bg-white object-cover"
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
                          Monogram: {item.ringConfig.engraving.outerMonogram.trim().toUpperCase()}
                        </p>
                      )}
                      {item.ringConfig?.engraving.diamondInscription.trim() && (
                        <p className="mt-0.5 text-[11px] text-[#0B1F3A]">
                          Girdle: {item.ringConfig.engraving.diamondInscription.trim().toUpperCase()}
                        </p>
                      )}

                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex items-center border border-[#D4DAD7] bg-white">
                          <button
                            type="button"
                            onClick={() => updateQty(item.id, -1)}
                            aria-label="Decrease quantity"
                            className="flex h-7 w-7 items-center justify-center text-[#525C64] hover:text-[#111820]"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-7 text-center text-xs tabular-nums text-[#111820]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQty(item.id, 1)}
                            aria-label="Increase quantity"
                            className="flex h-7 w-7 items-center justify-center text-[#525C64] hover:text-[#111820]"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          aria-label="Remove item"
                          className="inline-flex items-center gap-1 text-[11px] text-[#525C64] hover:text-[#111820]"
                        >
                          <Trash2 className="h-3 w-3" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Optional Gift / Client Code */}
              <div className="border-t border-[#E2E6E4] py-4">
                <button
                  type="button"
                  onClick={() => setPromoOpen((v) => !v)}
                  className="flex w-full items-center justify-between text-left text-[11px] font-medium uppercase tracking-[0.12em] text-[#0B1F3A]"
                >
                  <span>Gift card or private client code</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform ${promoOpen ? 'rotate-180' : ''}`}
                    strokeWidth={1.5}
                  />
                </button>
                {promoOpen && (
                  <div className="mt-3">
                    <div className="flex gap-2">
                      <input
                        value={promoCode}
                        onChange={(e) => {
                          setPromoCode(e.target.value);
                          setPromoMessage(null);
                        }}
                        placeholder="Enter code"
                        className="flex-1 border border-[#D4DAD7] bg-white px-3 py-2 text-xs text-[#111820] focus:border-[#0F3D2E] focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={handleApplyPromo}
                        className="border border-[#0B1F3A] px-4 py-2 text-[11px] font-medium uppercase tracking-[0.12em] text-[#0B1F3A] hover:bg-[#0B1F3A] hover:text-white"
                      >
                        Apply
                      </button>
                    </div>
                    {promoMessage && (
                      <p className="mt-2 text-[11px] text-[#525C64]">{promoMessage}</p>
                    )}
                  </div>
                )}
              </div>

              {/* Totals */}
              <div className="space-y-3 border-t border-[#E2E6E4] pt-4 text-xs">
                <div className="flex justify-between text-[#525C64]">
                  <span>Subtotal</span>
                  <span className="text-[#111820] tabular-nums">{formatCurrency(subtotal)}</span>
                </div>
                <div className="flex justify-between text-[#525C64]">
                  <span>
                    {deliveryMethod === 'showroom'
                      ? 'SoHo Showroom Collection'
                      : 'Insured Express Courier'}
                  </span>
                  <span className="font-medium text-[#0F3D2E]">Complimentary</span>
                </div>
                <div className="flex justify-between text-[#525C64]">
                  <span>Taxes &amp; Duties</span>
                  <span className="text-[#111820]">Calculated at confirmation</span>
                </div>
                <div className="flex items-baseline justify-between border-t border-[#E2E6E4] pt-4">
                  <span className="text-xs font-medium uppercase tracking-[0.14em] text-[#111820]">
                    Total
                  </span>
                  <div className="text-right">
                    <div className="font-serif text-3xl font-normal text-[#111820] tabular-nums">
                      {formatCurrency(subtotal)}
                    </div>
                    <div className="text-[10px] text-[#525C64]">USD · Fully insured</div>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="mt-6 w-full bg-[#0F3D2E] py-4 text-xs font-medium uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#164F3C] disabled:opacity-60"
              >
                {submitting
                  ? 'Processing Order…'
                  : paymentMethod === 'card'
                    ? `Pay ${formatCurrency(subtotal)}`
                    : `${selectedMethodMeta.ctaLabel} · ${formatCurrency(subtotal)}`}
              </button>

              <p className="mt-3 text-center text-[10px] leading-relaxed text-[#525C64]">
                By completing your order, you agree to ZAYNAH&rsquo;s Terms of Sale, Insured Shipping Policy, and 90-Day Complimentary Resizing.
              </p>

              {/* Full Accepted Payment Marks Bar */}
              <div className="mt-5 border-t border-[#E2E6E4] pt-4">
                <div className="mb-2.5 text-center text-[9.5px] font-medium uppercase tracking-[0.18em] text-[#525C64]">
                  Accepted Payment Methods
                </div>
                <AllPaymentMarksBar />
                <div className="mt-3 flex items-center justify-center gap-2 text-[10px] text-[#525C64]">
                  <Lock className="h-3 w-3 text-[#0F3D2E]" strokeWidth={1.5} />
                  <span>Protected by</span>
                  <StripeMark />
                  <span className="text-[#CBD3CF]">·</span>
                  <AirwallexMark />
                </div>
              </div>

              {/* Assurance Card */}
              <div className="mt-5 flex items-center gap-4 border-t border-[#E2E6E4] pt-5">
                <img
                  src="/assets/aistudio/7_5a8971a4.jpeg"
                  alt="ZAYNAH bridal presentation detail"
                  referrerPolicy="no-referrer"
                  className="h-16 w-14 shrink-0 object-cover object-top"
                />
                <div className="space-y-1 text-[11px] leading-relaxed text-[#525C64]">
                  <div className="flex items-center gap-1.5 font-medium text-[#0B1F3A]">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#0F3D2E]" strokeWidth={1.5} />
                    <span>GIA Certified · Lifetime Care</span>
                  </div>
                  <div className="flex items-center gap-3 pt-0.5">
                    <Link
                      href="/guides/ring-sizing-guide"
                      className="underline underline-offset-4 hover:text-[#0F3D2E]"
                    >
                      Size Guide
                    </Link>
                    <span>·</span>
                    <button
                      type="button"
                      onClick={() => setAppointmentOpen(true)}
                      className="underline underline-offset-4 hover:text-[#0B1F3A]"
                    >
                      Concierge
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-center gap-1.5 text-[10px] uppercase tracking-[0.14em] text-[#525C64]">
                <Sparkles className="h-3 w-3 text-[#B39359]" strokeWidth={1.5} />
                <span>Hand-finished in New York City</span>
              </div>
            </div>
          </aside>
        </form>
      </div>
    </main>
  );
}
