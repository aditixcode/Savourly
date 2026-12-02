import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  MapPin,
  Plus,
  CreditCard,
  Smartphone,
  Banknote,
  ShieldAlert,
  CheckCircle2,
  Loader2,
  ArrowLeft,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { RESTAURANTS } from '../data/restaurants';
import { Address, Order } from '../types';
import { formatINR } from '../utils/format';
import { VegBadge } from '../components/VegBadge';

const INSTRUCTION_CHIPS = [
  'Leave at door',
  'Call on arrival',
  "Don't ring doorbell",
  'Avoid single-use cutlery',
];

export function Checkout() {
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
    finalTotal,
    clearCart,
  } = useCart();

  const { user, selectedLocation, addAddress, placeOrder } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const fallbackAddresses: Address[] = user?.addresses?.length
    ? user.addresses
    : [
        {
          id: 'guest-addr-1',
          label: 'Home',
          line1: 'Flat 301, Residency Enclave',
          line2: selectedLocation.area,
          city: selectedLocation.city,
          pincode: '560038',
        },
      ];

  const [addresses, setAddresses] = useState<Address[]>(fallbackAddresses);
  const [selectedAddressId, setSelectedAddressId] = useState<string>(
    fallbackAddresses[0].id
  );
  const [showNewAddress, setShowNewAddress] = useState(false);

  const [newLabel, setNewLabel] = useState<Address['label']>('Home');
  const [newLine1, setNewLine1] = useState('');
  const [newLine2, setNewLine2] = useState('');
  const [newCity, setNewCity] = useState(selectedLocation.city);
  const [newPincode, setNewPincode] = useState('');

  const [customerName, setCustomerName] = useState(user?.name ?? '');
  const [customerPhone, setCustomerPhone] = useState(user?.phone ?? '');
  const [instructions, setInstructions] = useState('');

  const [paymentMethod, setPaymentMethod] = useState<Order['paymentMethod']>('UPI');
  const [upiId, setUpiId] = useState('demo@okaxis');
  const [cardLast4, setCardLast4] = useState('4242');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [errorMsg, setErrorMsg] = useState('');
  const [placing, setPlacing] = useState(false);

  if (items.length === 0) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-display text-2xl font-bold text-[#252923]">
          Your cart is empty
        </h1>
        <p className="mt-2 text-sm text-[#596154]">
          Add dishes from a restaurant before heading to checkout.
        </p>
        <Link
          to="/explore"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#174C3C] px-6 py-3 text-sm font-bold text-white hover:bg-[#103A2D]"
        >
          Browse Restaurants
        </Link>
      </main>
    );
  }

  const handleSaveNewAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLine1.trim() || !/^\d{6}$/.test(newPincode.trim())) {
      showToast({
        type: 'error',
        title: 'Invalid address',
        description: 'Enter house/flat details and a valid 6-digit pincode.',
      });
      return;
    }
    const created = addAddress({
      label: newLabel,
      line1: newLine1.trim(),
      line2: newLine2.trim() || selectedLocation.area,
      city: newCity.trim() || 'Bengaluru',
      pincode: newPincode.trim(),
    });
    setAddresses((prev) => [created, ...prev]);
    setSelectedAddressId(created.id);
    setShowNewAddress(false);
    setNewLine1('');
    setNewLine2('');
    setNewPincode('');
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (customerName.trim().length < 2) {
      setErrorMsg('Please enter the recipient full name.');
      return;
    }
    if (!/^[6-9]\d{9}$/.test(customerPhone.trim())) {
      setErrorMsg('Please enter a valid 10-digit Indian mobile number.');
      return;
    }
    if (paymentMethod === 'UPI' && !upiId.includes('@')) {
      setErrorMsg('Please enter a valid demo UPI ID (e.g. name@okaxis).');
      return;
    }

    const chosenAddress =
      addresses.find((a) => a.id === selectedAddressId) ?? addresses[0];
    const restaurant = RESTAURANTS.find((r) => r.id === restaurantId);

    setPlacing(true);
    window.setTimeout(() => {
      const order = placeOrder({
        restaurantId: restaurantId!,
        restaurantName: restaurantName!,
        restaurantImage: restaurant?.image ?? items[0].menuItem.image,
        restaurantArea: restaurant?.area ?? chosenAddress.city,
        items,
        subtotal,
        deliveryFee,
        platformFee,
        gst,
        discount,
        couponCode: appliedCouponCode ?? undefined,
        total: finalTotal,
        customerName: customerName.trim(),
        customerPhone: customerPhone.trim(),
        deliveryAddress: chosenAddress,
        deliveryInstructions: instructions.trim() || undefined,
        paymentMethod,
        estimatedDeliveryMins: restaurant?.deliveryTimeMins ?? 28,
      });

      clearCart();
      setPlacing(false);
      showToast({
        type: 'success',
        title: `Order ${order.id} placed!`,
        description: `Preparing your food at ${order.restaurantName}`,
      });
      navigate(`/order/${order.id}`);
    }, 650);
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <Link
            to="/cart"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#596154] hover:text-[#174C3C]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Cart
          </Link>
          <h1 className="mt-1 font-display text-[30px] font-bold tracking-tight text-[#252923] sm:text-[34px]">
            Checkout
          </h1>
        </div>
      </div>

      <form onSubmit={handlePlaceOrder} className="grid gap-8 lg:grid-cols-12">
        {/* Left Column */}
        <div className="space-y-6 lg:col-span-7">
          {/* 1. Delivery Address */}
          <section className="rounded-[20px] border border-[#DCE3D8] bg-white p-5 shadow-card sm:p-6">
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-lg font-bold text-[#252923]">
                <MapPin className="h-5 w-5 text-[#174C3C]" />
                Delivery Address
              </h2>
              <button
                type="button"
                onClick={() => setShowNewAddress((v) => !v)}
                className="inline-flex items-center gap-1 rounded-xl bg-[#E8EDE5] px-3 py-1.5 text-xs font-bold text-[#174C3C] transition-colors hover:bg-[#174C3C] hover:text-white"
              >
                <Plus className="h-3.5 w-3.5" />
                {showNewAddress ? 'Cancel' : 'Add New'}
              </button>
            </div>

            {showNewAddress && (
              <div className="mt-4 rounded-2xl border border-[#DCE3D8] bg-[#F7F5EB]/70 p-4">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="text-xs font-semibold text-[#596154]">Label</label>
                    <select
                      value={newLabel}
                      onChange={(e) => setNewLabel(e.target.value as Address['label'])}
                      className="mt-1 w-full rounded-xl border border-[#DCE3D8] bg-white px-3 py-2 text-sm focus:border-[#174C3C] focus:outline-none"
                    >
                      <option value="Home">Home</option>
                      <option value="Work">Work</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-[#596154]">Pincode *</label>
                    <input
                      type="text"
                      maxLength={6}
                      value={newPincode}
                      onChange={(e) => setNewPincode(e.target.value)}
                      placeholder="560038"
                      className="mt-1 w-full rounded-xl border border-[#DCE3D8] bg-white px-3 py-2 text-sm focus:border-[#174C3C] focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-xs font-semibold text-[#596154]">
                      Flat / House No., Building *
                    </label>
                    <input
                      type="text"
                      value={newLine1}
                      onChange={(e) => setNewLine1(e.target.value)}
                      placeholder="e.g. 204, Maple Heights"
                      className="mt-1 w-full rounded-xl border border-[#DCE3D8] bg-white px-3 py-2 text-sm focus:border-[#174C3C] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-[#596154]">
                      Street / Locality
                    </label>
                    <input
                      type="text"
                      value={newLine2}
                      onChange={(e) => setNewLine2(e.target.value)}
                      placeholder="e.g. Indiranagar 100ft Rd"
                      className="mt-1 w-full rounded-xl border border-[#DCE3D8] bg-white px-3 py-2 text-sm focus:border-[#174C3C] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-[#596154]">City</label>
                    <input
                      type="text"
                      value={newCity}
                      onChange={(e) => setNewCity(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-[#DCE3D8] bg-white px-3 py-2 text-sm focus:border-[#174C3C] focus:outline-none"
                    />
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleSaveNewAddress}
                  className="mt-3 rounded-xl bg-[#174C3C] px-4 py-2 text-xs font-bold text-white hover:bg-[#103A2D]"
                >
                  Save &amp; Use Address
                </button>
              </div>
            )}

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {addresses.map((addr) => {
                const selected = addr.id === selectedAddressId;
                return (
                  <button
                    key={addr.id}
                    type="button"
                    onClick={() => setSelectedAddressId(addr.id)}
                    className={`flex flex-col items-start rounded-2xl border p-4 text-left transition-all duration-200 ${
                      selected
                        ? 'border-[#174C3C] bg-[#E8EDE5] ring-2 ring-[#A8C686]/35'
                        : 'border-[#DCE3D8] bg-[#F7F5EB]/50 hover:border-[#A8C686]'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between">
                      <span className="rounded-lg bg-white px-2.5 py-0.5 text-xs font-bold text-[#252923] shadow-sm">
                        {addr.label}
                      </span>
                      {selected && (
                        <CheckCircle2 className="h-4 w-4 text-[#174C3C]" />
                      )}
                    </div>
                    <p className="mt-2.5 text-sm font-bold text-[#252923]">
                      {addr.line1}
                    </p>
                    <p className="mt-0.5 text-xs text-[#596154]">
                      {[addr.line2, addr.city, addr.pincode].filter(Boolean).join(', ')}
                    </p>
                  </button>
                );
              })}
            </div>
          </section>

          {/* 2. Contact & Delivery Instructions */}
          <section className="rounded-[20px] border border-[#DCE3D8] bg-white p-5 shadow-card sm:p-6">
            <h2 className="text-lg font-bold text-[#252923]">
              Receiver Details &amp; Instructions
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-xs font-semibold text-[#596154]">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Aarav Sharma"
                  className="mt-1 w-full rounded-xl border border-[#DCE3D8] bg-[#F7F5EB]/50 px-3.5 py-2.5 text-sm text-[#252923] focus:border-[#174C3C] focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-[#596154]">
                  Mobile Number (10 digits) *
                </label>
                <div className="mt-1 flex items-center rounded-xl border border-[#DCE3D8] bg-[#F7F5EB]/50 px-3 focus-within:border-[#174C3C]">
                  <span className="text-xs font-bold text-[#596154]">+91</span>
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value.replace(/\D/g, ''))}
                    placeholder="9876543210"
                    className="w-full bg-transparent px-2 py-2.5 text-sm text-[#252923] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="mt-4">
              <label className="text-xs font-semibold text-[#596154]">
                Delivery Instructions (optional)
              </label>
              <input
                type="text"
                value={instructions}
                onChange={(e) => setInstructions(e.target.value)}
                placeholder="e.g. Ring bell once, call on arrival"
                className="mt-1 w-full rounded-xl border border-[#DCE3D8] bg-[#F7F5EB]/50 px-3.5 py-2.5 text-sm text-[#252923] focus:border-[#174C3C] focus:outline-none"
              />
              <div className="mt-2.5 flex flex-wrap gap-2">
                {INSTRUCTION_CHIPS.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => setInstructions(chip)}
                    className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                      instructions === chip
                        ? 'border-[#174C3C] bg-[#E8EDE5] text-[#174C3C]'
                        : 'border-[#DCE3D8] bg-white text-[#596154] hover:border-[#A8C686]'
                    }`}
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* 3. Payment Method (Demo Only) */}
          <section className="rounded-[20px] border border-[#DCE3D8] bg-white p-5 shadow-card sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-[#252923]">Payment Method</h2>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#E6B88A]/40 px-3 py-1 text-[11px] font-bold text-[#252923]">
                <ShieldAlert className="h-3.5 w-3.5 text-[#174C3C]" />
                Demo only — no real charges
              </span>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {[
                { id: 'UPI' as const, label: 'UPI (Demo)', Icon: Smartphone },
                { id: 'CARD' as const, label: 'Card (Demo)', Icon: CreditCard },
                { id: 'COD' as const, label: 'Cash on Delivery', Icon: Banknote },
              ].map(({ id, label, Icon }) => {
                const active = paymentMethod === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setPaymentMethod(id)}
                    className={`flex items-center gap-2.5 rounded-2xl border p-3.5 text-left transition-all duration-200 ${
                      active
                        ? 'border-[#174C3C] bg-[#E8EDE5] text-[#174C3C]'
                        : 'border-[#DCE3D8] bg-[#F7F5EB]/50 text-[#252923] hover:border-[#A8C686]'
                    }`}
                  >
                    <Icon className="h-5 w-5 shrink-0" />
                    <span className="text-sm font-bold">{label}</span>
                  </button>
                );
              })}
            </div>

            {paymentMethod === 'UPI' && (
              <div className="mt-4 rounded-2xl border border-[#DCE3D8] bg-[#F7F5EB]/60 p-4">
                <label className="text-xs font-semibold text-[#596154]">
                  Demo UPI ID (no real transaction occurs)
                </label>
                <input
                  type="text"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  placeholder="yourname@okaxis"
                  className="mt-1.5 w-full rounded-xl border border-[#DCE3D8] bg-white px-3.5 py-2 text-sm text-[#252923] focus:border-[#174C3C] focus:outline-none"
                />
              </div>
            )}

            {paymentMethod === 'CARD' && (
              <div className="mt-4 rounded-2xl border border-[#DCE3D8] bg-[#F7F5EB]/60 p-4">
                <p className="text-xs font-semibold text-[#174C3C]">
                  Demo simulator — use test placeholder digits only; never enter real card numbers.
                </p>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="text-xs font-semibold text-[#596154]">
                      Last 4 Demo Digits
                    </label>
                    <input
                      type="text"
                      maxLength={4}
                      value={cardLast4}
                      onChange={(e) => setCardLast4(e.target.value.replace(/\D/g, ''))}
                      className="mt-1 w-full rounded-xl border border-[#DCE3D8] bg-white px-3 py-2 text-sm focus:border-[#174C3C] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-[#596154]">
                      Demo Expiry
                    </label>
                    <input
                      type="text"
                      maxLength={5}
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-[#DCE3D8] bg-white px-3 py-2 text-sm focus:border-[#174C3C] focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            )}

            {paymentMethod === 'COD' && (
              <p className="mt-4 rounded-2xl border border-[#DCE3D8] bg-[#F7F5EB]/60 p-4 text-xs text-[#596154]">
                Pay in cash or scan rider UPI QR at your doorstep when your order arrives.
              </p>
            )}
          </section>
        </div>

        {/* Right Column: Order Summary */}
        <div className="lg:col-span-5">
          <div className="sticky top-24 rounded-[20px] border border-[#DCE3D8] bg-white p-6 shadow-card">
            <h2 className="font-display text-xl font-bold text-[#252923]">
              Order Summary
            </h2>
            <p className="mt-0.5 text-xs font-semibold text-[#174C3C]">
              {restaurantName}
            </p>

            <div className="mt-4 max-h-60 space-y-2.5 overflow-y-auto border-b border-[#DCE3D8] pb-4 pr-1">
              {items.map((item) => (
                <div
                  key={item.menuItem.id}
                  className="flex items-center justify-between gap-2 text-sm"
                >
                  <div className="flex min-w-0 items-center gap-2">
                    <VegBadge isVeg={item.menuItem.isVeg} />
                    <span className="truncate font-medium text-[#252923]">
                      {item.menuItem.name}
                    </span>
                    <span className="shrink-0 text-xs font-bold text-[#596154]">
                      ×{item.quantity}
                    </span>
                  </div>
                  <span className="shrink-0 font-semibold text-[#252923]">
                    {formatINR(item.menuItem.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-4 space-y-2.5 border-b border-[#DCE3D8] pb-4 text-sm">
              <div className="flex justify-between text-[#596154]">
                <span>Subtotal</span>
                <span className="font-semibold text-[#252923]">
                  {formatINR(subtotal)}
                </span>
              </div>
              <div className="flex justify-between text-[#596154]">
                <span>Delivery Fee</span>
                <span className="font-semibold text-[#252923]">
                  {deliveryFee === 0 ? 'FREE' : formatINR(deliveryFee)}
                </span>
              </div>
              <div className="flex justify-between text-[#596154]">
                <span>Platform Fee</span>
                <span className="font-semibold text-[#252923]">
                  {formatINR(platformFee)}
                </span>
              </div>
              <div className="flex justify-between text-[#596154]">
                <span>GST (5%)</span>
                <span className="font-semibold text-[#252923]">
                  {formatINR(gst)}
                </span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-[#174C3C]">
                  <span>Discount ({appliedCouponCode})</span>
                  <span className="font-bold">−{formatINR(discount)}</span>
                </div>
              )}
            </div>

            <div className="mt-4 flex items-center justify-between">
              <span className="text-base font-bold text-[#252923]">
                Grand Total
              </span>
              <span className="text-xl font-bold text-[#174C3C]">
                {formatINR(finalTotal)}
              </span>
            </div>

            {errorMsg && (
              <p className="mt-4 rounded-xl bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-700">
                {errorMsg}
              </p>
            )}

            <button
              type="submit"
              disabled={placing}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#174C3C] py-3.5 text-sm font-bold text-white shadow-float transition-colors duration-200 hover:bg-[#103A2D] disabled:opacity-70"
            >
              {placing ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Confirming Order...
                </>
              ) : (
                `Place Order • ${formatINR(finalTotal)}`
              )}
            </button>
          </div>
        </div>
      </form>
    </main>
  );
}
