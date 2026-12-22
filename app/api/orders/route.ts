import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import {
  CATALOG_PRODUCTS,
  calculateRingPrice,
  type RingConfiguration,
} from '@/lib/catalog';
import { sendOrderConfirmationEmail, type OrderEmailLine } from '@/lib/resend';

const metalEnum = z.enum(['yellow-gold', 'champagne-gold', 'rose-gold', 'platinum', 'white-gold']);

const paymentMethodEnum = z.enum([
  'card',
  'apple_pay',
  'google_pay',
  'link',
  'paypal',
  'klarna',
  'affirm',
  'bank_wire',
]);

const ringConfigSchema = z.object({
  settingId: z.enum(['solitaire', 'cathedral', 'split-shank', 'pave', 'bezel', 'three-stone']),
  metalId: metalEnum,
  prongMetalId: metalEnum,
  bandFinish: z.enum(['high-polish', 'satin-brushed', 'hammered']),
  bandProfile: z.enum(['comfort-dome', 'knife-edge', 'flat-cigar']),
  bandWidthMm: z.number().min(1.5).max(4.6),
  hiddenHalo: z.boolean(),
  cutId: z.enum(['round', 'oval', 'emerald', 'cushion', 'pear', 'marquise', 'radiant', 'asscher']),
  orientation: z.enum(['north-south', 'east-west']),
  gemstone: z.enum(['white-diamond', 'champagne', 'salt-pepper', 'canary', 'emerald-gem', 'morganite']),
  carat: z.number().min(0.75).max(4.0),
  colorGrade: z.enum(['D', 'E', 'F', 'G', 'H']),
  clarityGrade: z.enum(['FL', 'VVS1', 'VVS2', 'VS1', 'VS2']),
  origin: z.enum(['lab-grown', 'natural']),
  ringSize: z.string().min(1).max(6),
  engraving: z.object({
    bandText: z.string().max(32),
    bandFont: z.enum(['garamond', 'script', 'classic-caps']),
    bandFinish: z.enum(['laser-dark', 'deep-etch', 'gold-leaf']),
    outerMonogram: z.string().max(8),
    diamondInscription: z.string().max(18),
  }),
});

const orderItemSchema = z.object({
  kind: z.enum(['ready-to-wear', 'bespoke-ring']),
  title: z.string().min(1).max(120),
  subtitle: z.string().max(240),
  quantity: z.number().int().min(1).max(10),
  productId: z.string().optional(),
  ringConfig: ringConfigSchema.optional(),
});

const billingAddressSchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  addressLine1: z.string().trim().min(4).max(160),
  addressLine2: z.string().trim().max(120).optional().or(z.literal('')),
  city: z.string().trim().min(2).max(80),
  stateProvince: z.string().trim().min(2).max(80),
  postalCode: z.string().trim().min(3).max(24),
  country: z.string().trim().min(2).max(60),
});

const createOrderSchema = z.object({
  customer: z.object({
    fullName: z.string().trim().min(2).max(120),
    firstName: z.string().trim().min(1).max(60).optional(),
    lastName: z.string().trim().min(1).max(60).optional(),
    email: z.string().trim().email().max(160),
    phone: z.string().trim().min(6).max(40),
    company: z.string().trim().max(120).optional().or(z.literal('')),
    address: z.string().trim().min(4).max(160),
    addressLine2: z.string().trim().max(120).optional().or(z.literal('')),
    city: z.string().trim().min(2).max(80),
    stateProvince: z.string().trim().min(1).max(80).optional().or(z.literal('')),
    postalCode: z.string().trim().min(3).max(24),
    country: z.string().trim().min(2).max(60),
    deliveryInstructions: z.string().trim().max(240).optional().or(z.literal('')),
    giftNote: z.string().trim().max(240).optional().or(z.literal('')),
    marketingOptIn: z.boolean().optional(),
  }),
  deliveryMethod: z.enum(['courier', 'showroom']).default('courier'),
  paymentMethod: paymentMethodEnum.default('card'),
  billingSameAsShipping: z.boolean().default(true),
  billingAddress: billingAddressSchema.optional(),
  items: z.array(orderItemSchema).min(1).max(20),
});

function detectConfiguredGateway(): 'stripe' | 'airwallex' | 'gateway-pending' {
  const preferred = process.env.PAYMENT_PROVIDER?.trim().toLowerCase();
  if (preferred === 'airwallex' && process.env.AIRWALLEX_API_KEY?.trim()) {
    return 'airwallex';
  }
  if (process.env.STRIPE_SECRET_KEY?.trim()) {
    return 'stripe';
  }
  if (process.env.AIRWALLEX_API_KEY?.trim()) {
    return 'airwallex';
  }
  return 'gateway-pending';
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = createOrderSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Please complete all required contact, delivery, and billing fields.' },
        { status: 400 }
      );
    }

    const { customer, items, deliveryMethod, paymentMethod, billingSameAsShipping, billingAddress } =
      parsed.data;

    if (!billingSameAsShipping && !billingAddress) {
      return NextResponse.json(
        { error: 'Please complete your billing address or select same as delivery address.' },
        { status: 400 }
      );
    }

    const verifiedLines: OrderEmailLine[] = [];
    let serverTotalUsd = 0;

    for (const item of items) {
      if (item.kind === 'bespoke-ring' && item.ringConfig) {
        const pricing = calculateRingPrice(item.ringConfig as RingConfiguration);
        serverTotalUsd += pricing.total * item.quantity;
        verifiedLines.push({
          title: item.title,
          subtitle: item.subtitle,
          quantity: item.quantity,
          unitPrice: pricing.total,
          bandEngraving: item.ringConfig.engraving.bandText.trim() || undefined,
          diamondInscription: item.ringConfig.engraving.diamondInscription.trim() || undefined,
        });
      } else {
        const product = CATALOG_PRODUCTS.find((p) => p.id === item.productId);
        if (!product) {
          return NextResponse.json(
            { error: 'One of the items in your bag is no longer available.' },
            { status: 400 }
          );
        }
        serverTotalUsd += product.price * item.quantity;
        verifiedLines.push({
          title: product.title,
          subtitle: item.subtitle,
          quantity: item.quantity,
          unitPrice: product.price,
        });
      }
    }

    const orderSuffix = Math.floor(1000 + Math.random() * 9000);
    const orderRef = `ZYN-${new Date().getFullYear()}-${orderSuffix}`;
    const gateway = detectConfiguredGateway();

    const paymentStatus =
      paymentMethod === 'bank_wire'
        ? 'awaiting_wire_transfer'
        : gateway === 'gateway-pending'
          ? 'awaiting_gateway_capture'
          : 'payment_initiated';

    let emailResult: { sent: boolean; provider: 'resend' | 'preview-log' } = {
      sent: false,
      provider: 'preview-log',
    };

    try {
      emailResult = await sendOrderConfirmationEmail({
        orderRef,
        customerName: customer.fullName,
        customerEmail: customer.email,
        shippingCity:
          deliveryMethod === 'showroom'
            ? 'SoHo Showroom, New York'
            : `${customer.city}, ${customer.country}`,
        totalUsd: serverTotalUsd,
        items: verifiedLines,
      });
    } catch (emailErr) {
      console.error('Resend dispatch skipped due to provider response:', emailErr);
    }

    return NextResponse.json({
      orderRef,
      totalUsd: serverTotalUsd,
      estimatedDispatch:
        deliveryMethod === 'showroom' ? 'Ready by private appointment' : '5–10 business days',
      deliveryMethod,
      paymentMethod,
      paymentGateway: gateway,
      paymentStatus,
      shippingSummary:
        deliveryMethod === 'showroom'
          ? '142 Mercer Street, New York, NY 10012 (Private Showroom Collection)'
          : [
              customer.address,
              customer.addressLine2,
              `${customer.city}${customer.stateProvince ? `, ${customer.stateProvince}` : ''} ${customer.postalCode}`,
              customer.country,
            ]
              .filter(Boolean)
              .join(' · '),
      emailSent: emailResult.sent,
      emailProvider: emailResult.provider,
      items: verifiedLines,
    });
  } catch (error) {
    console.error('Order submission error:', error);
    return NextResponse.json(
      { error: 'Unable to complete your order right now. Please try again.' },
      { status: 500 }
    );
  }
}
