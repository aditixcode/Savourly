import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { CartItem, MenuItem } from '../types';
import { OFFERS, calculateCouponDiscount } from '../data/offers';
import { readStorage, writeStorage } from '../utils/storage';
import { useToast } from './ToastContext';

const CART_KEY = 'savourly_cart_v1';
const COUPON_KEY = 'savourly_coupon_v1';

interface PendingSwitch {
  menuItem: MenuItem;
  restaurantName: string;
}

interface CartContextValue {
  items: CartItem[];
  restaurantId: string | null;
  restaurantName: string | null;
  totalItems: number;
  subtotal: number;
  deliveryFee: number;
  platformFee: number;
  gst: number;
  discount: number;
  appliedCouponCode: string | null;
  couponError: string | null;
  finalTotal: number;
  pendingSwitch: PendingSwitch | null;
  addItem: (menuItem: MenuItem, restaurantName: string) => void;
  confirmSwitchRestaurant: () => void;
  cancelSwitchRestaurant: () => void;
  updateQuantity: (menuItemId: string, delta: number) => void;
  removeItem: (menuItemId: string) => void;
  clearCart: () => void;
  applyCoupon: (code: string) => { ok: boolean; message: string };
  removeCoupon: () => void;
  getItemQuantity: (menuItemId: string) => number;
  replaceCartWithItems: (newItems: CartItem[]) => void;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const { showToast } = useToast();
  const [items, setItems] = useState<CartItem[]>(() => readStorage<CartItem[]>(CART_KEY, []));
  const [appliedCouponCode, setAppliedCouponCode] = useState<string | null>(() =>
    readStorage<string | null>(COUPON_KEY, null)
  );
  const [pendingSwitch, setPendingSwitch] = useState<PendingSwitch | null>(null);

  useEffect(() => {
    writeStorage(CART_KEY, items);
  }, [items]);

  useEffect(() => {
    writeStorage(COUPON_KEY, appliedCouponCode);
  }, [appliedCouponCode]);

  const restaurantId = items[0]?.restaurantId ?? null;
  const restaurantName = items[0]?.restaurantName ?? null;

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.menuItem.price * item.quantity, 0),
    [items]
  );

  const deliveryFee = items.length === 0 ? 0 : subtotal >= 499 ? 0 : 35;
  const platformFee = items.length === 0 ? 0 : 6;
  const gst = items.length === 0 ? 0 : Math.round(subtotal * 0.05);

  const { discount, couponError } = useMemo(() => {
    if (!appliedCouponCode || items.length === 0) {
      return { discount: 0, couponError: null };
    }
    const offer = OFFERS.find((o) => o.code === appliedCouponCode);
    if (!offer) return { discount: 0, couponError: 'Coupon no longer valid.' };
    const res = calculateCouponDiscount(offer, subtotal, deliveryFee);
    return { discount: res.discount, couponError: res.error ?? null };
  }, [appliedCouponCode, items.length, subtotal, deliveryFee]);

  const finalTotal = Math.max(0, subtotal + deliveryFee + platformFee + gst - discount);

  const addItem = (menuItem: MenuItem, restName: string) => {
    if (items.length > 0 && items[0].restaurantId !== menuItem.restaurantId) {
      setPendingSwitch({ menuItem, restaurantName: restName });
      return;
    }

    setItems((prev) => {
      const existing = prev.find((i) => i.menuItem.id === menuItem.id);
      if (existing) {
        return prev.map((i) =>
          i.menuItem.id === menuItem.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { menuItem, restaurantId: menuItem.restaurantId, restaurantName: restName, quantity: 1 }];
    });

    showToast({
      type: 'success',
      title: `Added ${menuItem.name}`,
      description: `From ${restName}`,
    });
  };

  const confirmSwitchRestaurant = () => {
    if (!pendingSwitch) return;
    const { menuItem, restaurantName: restName } = pendingSwitch;
    setItems([
      {
        menuItem,
        restaurantId: menuItem.restaurantId,
        restaurantName: restName,
        quantity: 1,
      },
    ]);
    setAppliedCouponCode(null);
    setPendingSwitch(null);
    showToast({
      type: 'success',
      title: 'Cart updated',
      description: `Started fresh order from ${restName}`,
    });
  };

  const cancelSwitchRestaurant = () => setPendingSwitch(null);

  const updateQuantity = (menuItemId: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.menuItem.id === menuItemId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (menuItemId: string) => {
    const target = items.find((i) => i.menuItem.id === menuItemId);
    setItems((prev) => prev.filter((item) => item.menuItem.id !== menuItemId));
    if (target) {
      showToast({
        type: 'info',
        title: `Removed ${target.menuItem.name}`,
      });
    }
  };

  const clearCart = () => {
    setItems([]);
    setAppliedCouponCode(null);
  };

  const replaceCartWithItems = (newItems: CartItem[]) => {
    setItems(newItems);
    setAppliedCouponCode(null);
  };

  const applyCoupon = (code: string) => {
    const normalized = code.trim().toUpperCase();
    const offer = OFFERS.find((o) => o.code === normalized);
    if (!offer) {
      return { ok: false, message: 'Invalid coupon code. Try SAVOURLY50 or BIRYANI100.' };
    }
    const res = calculateCouponDiscount(offer, subtotal, deliveryFee);
    if (res.error) {
      return { ok: false, message: res.error };
    }
    setAppliedCouponCode(offer.code);
    showToast({
      type: 'success',
      title: `Coupon ${offer.code} applied!`,
      description: `You save ₹${res.discount} on this order.`,
    });
    return { ok: true, message: `Saved ₹${res.discount} with ${offer.code}` };
  };

  const removeCoupon = () => {
    setAppliedCouponCode(null);
    showToast({ type: 'info', title: 'Coupon removed' });
  };

  const getItemQuantity = (menuItemId: string) =>
    items.find((i) => i.menuItem.id === menuItemId)?.quantity ?? 0;

  return (
    <CartContext.Provider
      value={{
        items,
        restaurantId,
        restaurantName,
        totalItems,
        subtotal,
        deliveryFee,
        platformFee,
        gst,
        discount,
        appliedCouponCode,
        couponError,
        finalTotal,
        pendingSwitch,
        addItem,
        confirmSwitchRestaurant,
        cancelSwitchRestaurant,
        updateQuantity,
        removeItem,
        clearCart,
        applyCoupon,
        removeCoupon,
        getItemQuantity,
        replaceCartWithItems,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}

