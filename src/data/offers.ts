import { Offer } from '../types';

export const OFFERS: Offer[] = [
  {
    code: 'SAVOURLY50',
    title: '50% OFF up to ₹120',
    description: 'Valid on your order above ₹249 across all partner kitchens.',
    discountType: 'percent',
    discountValue: 50,
    maxDiscount: 120,
    minOrder: 249,
    tag: 'Welcome Deal',
    validTill: 'Valid today',
  },
  {
    code: 'FEAST200',
    title: 'Flat ₹200 OFF',
    description: 'Great for group orders and weekend family spreads above ₹799.',
    discountType: 'flat',
    discountValue: 200,
    minOrder: 799,
    tag: 'Party Saver',
    validTill: 'Limited period',
  },
  {
    code: 'BIRYANI100',
    title: 'Flat ₹100 OFF',
    description: 'Instant ₹100 discount on cart totals of ₹399 or more.',
    discountType: 'flat',
    discountValue: 100,
    minOrder: 399,
    tag: 'Bestseller',
    validTill: 'All week',
  },
  {
    code: 'FREEDEL',
    title: 'Free Delivery',
    description: 'Zero delivery fee on orders above ₹199 — no surge charges.',
    discountType: 'freedel',
    discountValue: 40,
    minOrder: 199,
    tag: 'Zero Delivery',
    validTill: 'Every order',
  },
];

export function calculateCouponDiscount(
  offer: Offer,
  subtotal: number,
  deliveryFee: number
): { discount: number; error?: string } {
  if (subtotal < offer.minOrder) {
    return {
      discount: 0,
      error: `Add ₹${offer.minOrder - subtotal} more to unlock ${offer.code}`,
    };
  }
  if (offer.discountType === 'freedel') {
    return { discount: deliveryFee };
  }
  if (offer.discountType === 'flat') {
    return { discount: Math.min(offer.discountValue, subtotal) };
  }
  const raw = Math.round((subtotal * offer.discountValue) / 100);
  const capped = offer.maxDiscount ? Math.min(raw, offer.maxDiscount) : raw;
  return { discount: Math.min(capped, subtotal) };
}

