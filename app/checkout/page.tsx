import React from 'react';
import type { Metadata } from 'next';
import CheckoutPage from '@/components/CheckoutPage';

export const metadata: Metadata = {
  title: 'Checkout & Reservation | ZAYNAH',
  description:
    'Complete your private ZAYNAH jewelry reservation with complimentary insured express delivery or SoHo showroom pickup.',
  openGraph: {
    title: 'Checkout & Reservation | ZAYNAH',
    description:
      'Complete your private ZAYNAH jewelry reservation with complimentary insured express delivery or SoHo showroom pickup.',
    type: 'website',
  },
};

export default function CheckoutRoute() {
  return <CheckoutPage />;
}
