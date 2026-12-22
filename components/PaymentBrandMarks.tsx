import React from 'react';

export type PaymentMethodId =
  | 'card'
  | 'apple_pay'
  | 'google_pay'
  | 'link'
  | 'paypal'
  | 'klarna'
  | 'affirm'
  | 'bank_wire';

export interface PaymentMethodMeta {
  id: PaymentMethodId;
  label: string;
  shortLabel: string;
  category: 'card' | 'wallet' | 'bnpl' | 'wire';
  description: string;
  ctaLabel: string;
}

export const PAYMENT_METHODS: PaymentMethodMeta[] = [
  {
    id: 'card',
    label: 'Credit or Debit Card',
    shortLabel: 'Card',
    category: 'card',
    description: 'Visa, Mastercard, American Express, Discover, UnionPay, and JCB.',
    ctaLabel: 'Pay',
  },
  {
    id: 'apple_pay',
    label: 'Apple Pay',
    shortLabel: 'Apple Pay',
    category: 'wallet',
    description: 'Confirm swiftly using Face ID, Touch ID, or Apple Wallet.',
    ctaLabel: 'Pay with Apple Pay',
  },
  {
    id: 'google_pay',
    label: 'Google Pay',
    shortLabel: 'Google Pay',
    category: 'wallet',
    description: 'Express checkout with your saved Google Pay cards.',
    ctaLabel: 'Pay with Google Pay',
  },
  {
    id: 'link',
    label: 'Link by Stripe',
    shortLabel: 'Link',
    category: 'wallet',
    description: 'One-click autofill for returning Stripe Link clients.',
    ctaLabel: 'Pay with Link',
  },
  {
    id: 'paypal',
    label: 'PayPal',
    shortLabel: 'PayPal',
    category: 'wallet',
    description: 'Authorize directly through your PayPal balance or linked bank.',
    ctaLabel: 'Continue to PayPal',
  },
  {
    id: 'affirm',
    label: 'Affirm Monthly Financing',
    shortLabel: 'Affirm',
    category: 'bnpl',
    description: 'Split into 6, 12, or 24 transparent monthly payments with zero hidden fees.',
    ctaLabel: 'Continue to Affirm',
  },
  {
    id: 'klarna',
    label: 'Klarna Pay Over Time',
    shortLabel: 'Klarna',
    category: 'bnpl',
    description: 'Flexible interest-free installments or extended financing at checkout.',
    ctaLabel: 'Continue to Klarna',
  },
  {
    id: 'bank_wire',
    label: 'Bank Wire / ACH Transfer',
    shortLabel: 'Wire Transfer',
    category: 'wire',
    description: 'Preferred for high-value engagement rings and Loose Natural Diamonds (SWIFT, SEPA, ACH).',
    ctaLabel: 'Place Order & Get Wire Details',
  },
];

export const COUNTRIES = [
  'United States',
  'Canada',
  'United Kingdom',
  'Switzerland',
  'France',
  'Germany',
  'Italy',
  'Netherlands',
  'Spain',
  'Belgium',
  'United Arab Emirates',
  'Singapore',
  'Australia',
  'Japan',
  'Other',
];

const badgeBase =
  'inline-flex h-6 items-center justify-center rounded-[3px] border px-1.5 leading-none select-none shrink-0';

export function VisaMark() {
  return (
    <span className={`${badgeBase} border-[#D4DAD7] bg-white px-2 text-[10px] font-bold italic tracking-[0.06em] text-[#1A1F71]`}>
      VISA
    </span>
  );
}

export function MastercardMark() {
  return (
    <span
      aria-label="Mastercard"
      className={`${badgeBase} border-[#D4DAD7] bg-white px-2`}
    >
      <span className="h-3.5 w-3.5 rounded-full bg-[#EB001B]" />
      <span className="-ml-1.5 h-3.5 w-3.5 rounded-full bg-[#F79E1B]/90" />
    </span>
  );
}

export function AmexMark() {
  return (
    <span className={`${badgeBase} border-[#006FCF] bg-[#006FCF] px-1.5 text-[8.5px] font-bold uppercase tracking-[0.06em] text-white`}>
      AMEX
    </span>
  );
}

export function DiscoverMark() {
  return (
    <span className={`${badgeBase} border-[#D4DAD7] bg-white px-1.5 text-[8px] font-bold uppercase tracking-[0.04em] text-[#111820]`}>
      DISCOVER
    </span>
  );
}

export function UnionPayMark() {
  return (
    <span className={`${badgeBase} border-[#D4DAD7] bg-white overflow-hidden p-0`}>
      <span className="flex h-full items-center bg-[#D9232E] px-1 text-[7.5px] font-bold text-white">Union</span>
      <span className="flex h-full items-center bg-[#00447C] px-1 text-[7.5px] font-bold text-white">Pay</span>
    </span>
  );
}

export function JcbMark() {
  return (
    <span className={`${badgeBase} border-[#D4DAD7] bg-white px-1.5 text-[9px] font-bold tracking-[0.04em] text-[#0E4C96]`}>
      JCB
    </span>
  );
}

export function ApplePayMark({ dark = false }: { dark?: boolean }) {
  return (
    <span
      className={`inline-flex h-6 items-center justify-center rounded-[3px] border px-2 text-[10px] font-semibold tracking-tight leading-none select-none shrink-0 ${
        dark
          ? 'border-white/25 bg-black text-white'
          : 'border-[#111820] bg-[#111820] text-white'
      }`}
    >
      &nbsp;Pay
    </span>
  );
}

export function GooglePayMark() {
  return (
    <span className={`${badgeBase} border-[#D4DAD7] bg-white px-2 text-[10px] font-semibold tracking-tight text-[#1F2937]`}>
      <span className="mr-0.5 font-bold text-[#4285F4]">G</span>
      <span>Pay</span>
    </span>
  );
}

export function LinkPayMark() {
  return (
    <span className={`${badgeBase} border-[#00D66F] bg-[#00D66F] px-2 text-[10px] font-bold tracking-tight text-[#0A2540]`}>
      link
    </span>
  );
}

export function PayPalMark() {
  return (
    <span className={`${badgeBase} border-[#D4DAD7] bg-white px-2 text-[10px] font-bold italic tracking-tight`}>
      <span className="text-[#003087]">Pay</span>
      <span className="text-[#0079C1]">Pal</span>
    </span>
  );
}

export function KlarnaMark() {
  return (
    <span className={`${badgeBase} border-[#FFA8CD] bg-[#FFA8CD] px-2 text-[10px] font-bold tracking-tight text-[#0A0B09]`}>
      Klarna.
    </span>
  );
}

export function AffirmMark() {
  return (
    <span className={`${badgeBase} border-[#4A4AF4] bg-white px-2 text-[10px] font-bold tracking-tight text-[#4A4AF4]`}>
      affirm
    </span>
  );
}

export function BankWireMark() {
  return (
    <span className={`${badgeBase} border-[#0B1F3A]/30 bg-[#EEF2F7] px-2 text-[8.5px] font-semibold uppercase tracking-[0.08em] text-[#0B1F3A]`}>
      ACH · SWIFT · SEPA
    </span>
  );
}

export function StripeMark() {
  return (
    <span className="text-[11px] font-bold tracking-tight text-[#635BFF] select-none">
      stripe
    </span>
  );
}

export function AirwallexMark() {
  return (
    <span className="text-[11px] font-semibold tracking-tight text-[#0B1F3A] select-none">
      airwallex
    </span>
  );
}

export function CardNetworkRow() {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <VisaMark />
      <MastercardMark />
      <AmexMark />
      <DiscoverMark />
      <UnionPayMark />
      <JcbMark />
    </div>
  );
}

export function AllPaymentMarksBar() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-1.5">
      <VisaMark />
      <MastercardMark />
      <AmexMark />
      <DiscoverMark />
      <ApplePayMark />
      <GooglePayMark />
      <LinkPayMark />
      <PayPalMark />
      <AffirmMark />
      <KlarnaMark />
      <BankWireMark />
    </div>
  );
}
