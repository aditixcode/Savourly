import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ShoppingBag,
  ArrowRight,
  Tag,
  X,
  Store,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { OFFERS } from '../data/offers';
import { formatINR } from '../utils/format';
import { CartItem } from '../components/CartItem';

export function Cart() {
  const {
    items,
    restaurantId,
    restaurantName,
    subtotal,
    deliveryFee,
    platformFee,
    gst,
    discount,
    appliedCouponCode,
    couponError,
    finalTotal,
    applyCoupon,
    removeCoupon,
    clearCart,
  } = useCart();

  const [couponInput, setCouponInput] = useState('');
  const [couponFeedback, setCouponFeedback] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  const navigate = useNavigate();

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const res = applyCoupon(couponInput);
    setCouponFeedback(res);
    if (res.ok) setCouponInput('');
  };

  if (items.length === 0) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <div className="flex flex-col items-center rounded-[20px] border border-[#DCE3D8] bg-white px-6 py-16 text-center shadow-card">
          <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-[#E8EDE5] text-[#174C3C]">
            <ShoppingBag className="h-10 w-10" />
          </div>
          <h1 className="mt-5 font-display text-2xl font-bold text-[#252923]">
            Your Savourly cart is empty
          </h1>
          <p className="mt-2 max-w-md text-sm text-[#596154]">
            Good food is always cooking. Browse curated Indian kitchens and add your favourite dishes to begin.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              to="/explore"
              className="inline-flex items-center gap-2 rounded-xl bg-[#174C3C] px-6 py-3 text-sm font-bold text-white shadow-float transition-colors hover:bg-[#103A2D]"
            >
              Continue Shopping
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/"
              className="rounded-xl border border-[#DCE3D8] bg-[#F7F5EB] px-6 py-3 text-sm font-bold text-[#252923] hover:border-[#174C3C]"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DCE3D8] pb-5">
        <div>
          <h1 className="font-display text-[30px] font-bold tracking-tight text-[#252923] sm:text-[34px]">
            Your Cart
          </h1>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-[#596154]">
            <Store className="h-4 w-4 text-[#174C3C]" />
            Ordering from{' '}
            <Link
              to={`/restaurant/${restaurantId}`}
              className="font-bold text-[#252923] underline decoration-[#A8C686] underline-offset-4 hover:text-[#174C3C]"
            >
              {restaurantName}
            </Link>
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to={`/restaurant/${restaurantId}`}
            className="rounded-xl border border-[#DCE3D8] bg-white px-4 py-2 text-xs font-bold text-[#174C3C] transition-colors hover:border-[#174C3C] hover:bg-[#E8EDE5]/50"
          >
            + Add more items
          </Link>
          <button
            type="button"
            onClick={clearCart}
            className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50/70 px-3.5 py-2 text-xs font-bold text-rose-700 hover:bg-rose-100"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Clear Cart
          </button>
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        {/* Left: Items & Coupons */}
        <div className="space-y-4 lg:col-span-7">
          {items.map((item) => (
            <CartItem key={item.menuItem.id} item={item} />
          ))}

          {/* Free delivery nudge */}
          {subtotal < 499 && (
            <div className="flex items-center gap-3 rounded-2xl border border-[#E6B88A] bg-[#E6B88A]/25 p-4 text-xs font-semibold text-[#252923]">
              <Sparkles className="h-4 w-4 shrink-0 text-[#174C3C]" />
              <span>
                Add dishes worth{' '}
                <span className="font-bold text-[#174C3C]">
                  {formatINR(499 - subtotal)}
                </span>{' '}
                more to unlock Free Delivery (or apply code <span className="font-mono">FREEDEL</span>).
              </span>
            </div>
          )}

          {/* Coupon Drawer */}
          <div className="rounded-[20px] border border-[#DCE3D8] bg-white p-5 shadow-card">
            <h2 className="flex items-center gap-2 text-base font-bold text-[#252923]">
              <Tag className="h-4 w-4 text-[#174C3C]" />
              Apply Coupon
            </h2>

            {appliedCouponCode ? (
              <div className="mt-3 flex items-center justify-between rounded-2xl border border-[#A8C686] bg-[#E8EDE5] px-4 py-3">
                <div>
                  <p className="text-sm font-bold text-[#174C3C]">
                    {appliedCouponCode} applied
                  </p>
                  <p className="text-xs text-[#252923]">
                    {couponError
                      ? couponError
                      : `Saving ${formatINR(discount)} on this order`}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={removeCoupon}
                  className="rounded-lg p-1.5 text-[#174C3C] hover:bg-white/60"
                  aria-label="Remove coupon"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyCoupon} className="mt-3 flex gap-2">
                <input
                  type="text"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                  placeholder="Enter code (e.g. SAVOURLY50)"
                  className="min-w-0 flex-1 rounded-xl border border-[#DCE3D8] bg-[#F7F5EB]/60 px-3.5 py-2.5 font-mono text-sm uppercase text-[#252923] focus:border-[#174C3C] focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-xl bg-[#174C3C] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#103A2D]"
                >
                  Apply
                </button>
              </form>
            )}

            {couponFeedback && !appliedCouponCode && (
              <p
                className={`mt-2 text-xs font-semibold ${
                  couponFeedback.ok ? 'text-[#174C3C]' : 'text-rose-700'
                }`}
              >
                {couponFeedback.message}
              </p>
            )}

            <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {OFFERS.map((offer) => {
                const eligible = subtotal >= offer.minOrder;
                const isApplied = appliedCouponCode === offer.code;
                return (
                  <button
                    key={offer.code}
                    type="button"
                    onClick={() => {
                      const res = applyCoupon(offer.code);
                      setCouponFeedback(res);
                    }}
                    className={`flex items-center justify-between rounded-2xl border p-3 text-left transition-colors duration-200 ${
                      isApplied
                        ? 'border-[#174C3C] bg-[#E8EDE5]'
                        : 'border-dashed border-[#DCE3D8] bg-[#F7F5EB]/70 hover:border-[#174C3C]'
                    }`}
                  >
                    <div className="min-w-0 pr-2">
                      <p className="font-mono text-xs font-bold text-[#174C3C]">
                        {offer.code}
                      </p>
                      <p className="truncate text-xs font-semibold text-[#252923]">
                        {offer.title}
                      </p>
                      <p className="text-[11px] text-[#596154]">
                        Min. order {formatINR(offer.minOrder)}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 text-xs font-bold ${
                        isApplied
                          ? 'text-[#174C3C]'
                          : eligible
                          ? 'text-[#174C3C]'
                          : 'text-[#596154]'
                      }`}
                    >
                      {isApplied ? 'Applied' : 'Tap to apply'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Bill Summary */}
        <div className="lg:col-span-5">
          <div className="sticky top-24 rounded-[20px] border border-[#DCE3D8] bg-white p-6 shadow-card">
            <h2 className="font-display text-xl font-bold text-[#252923]">Bill Details</h2>

            <div className="mt-4 space-y-3 border-b border-[#DCE3D8] pb-4 text-sm">
              <div className="flex justify-between text-[#596154]">
                <span>Item Total</span>
                <span className="font-semibold text-[#252923]">
                  {formatINR(subtotal)}
                </span>
              </div>
              <div className="flex justify-between text-[#596154]">
                <span>Delivery Partner Fee</span>
                <span className="font-semibold text-[#252923]">
                  {deliveryFee === 0 ? (
                    <span className="text-[#174C3C]">FREE</span>
                  ) : (
                    formatINR(deliveryFee)
                  )}
                </span>
              </div>
              <div className="flex justify-between text-[#596154]">
                <span>Platform Fee</span>
                <span className="font-semibold text-[#252923]">
                  {formatINR(platformFee)}
                </span>
              </div>
              <div className="flex justify-between text-[#596154]">
                <span>GST &amp; Restaurant Charges (5%)</span>
                <span className="font-semibold text-[#252923]">
                  {formatINR(gst)}
                </span>
              </div>

              {discount > 0 && (
                <div className="flex justify-between text-[#174C3C]">
                  <span>Coupon Discount ({appliedCouponCode})</span>
                  <span className="font-bold">−{formatINR(discount)}</span>
                </div>
              )}
            </div>

            <div className="mt-4 flex items-center justify-between">
              <span className="text-base font-bold text-[#252923]">To Pay</span>
              <span className="text-xl font-bold text-[#174C3C]">
                {formatINR(finalTotal)}
              </span>
            </div>

            <button
              type="button"
              onClick={() => navigate('/checkout')}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#174C3C] py-3.5 text-sm font-bold text-white shadow-float transition-colors duration-200 hover:bg-[#103A2D]"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <p className="mt-3 text-center text-[11px] text-[#596154]">
              100% contactless delivery available at next step
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
