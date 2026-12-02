import React, { createContext, useContext, useEffect, useState } from 'react';
import { Address, DemoUser, Order, OrderStatusStep } from '../types';
import { DELIVERY_LOCATIONS } from '../data/categories';
import { MENU_ITEMS } from '../data/menu';
import { RESTAURANTS } from '../data/restaurants';
import { generateOrderId } from '../utils/format';
import { readStorage, removeStorage, writeStorage } from '../utils/storage';
import { useToast } from './ToastContext';

const USER_KEY = 'savourly_current_user_v1';
const USERS_DB_KEY = 'savourly_users_db_v1';
const FAVORITES_KEY = 'savourly_favorites_v1';
const LOCATION_KEY = 'savourly_location_v1';
const ORDERS_KEY = 'savourly_orders_v1';

const DEFAULT_DEMO_USER: DemoUser = {
  id: 'demo-aarav',
  name: 'Aarav Sharma',
  email: 'aarav@savourly.in',
  phone: '9876543210',
  password: 'password123',
  createdAt: '2026-01-15T10:00:00.000Z',
  addresses: [
    {
      id: 'addr-1',
      label: 'Home',
      line1: 'Flat 402, Palm Grove Residency',
      line2: '12th Main, HAL 2nd Stage, Indiranagar',
      landmark: 'Near CMH Road Metro Station',
      city: 'Bengaluru',
      pincode: '560038',
    },
    {
      id: 'addr-2',
      label: 'Work',
      line1: '9th Floor, Koramangala Tech Park',
      line2: '80 Feet Road, 4th Block',
      landmark: 'Opposite Sony Signal',
      city: 'Bengaluru',
      pincode: '560034',
    },
  ],
};

function createSeedOrder(): Order {
  const rest = RESTAURANTS[0];
  const dish1 = MENU_ITEMS.find((m) => m.id === 'm101')!;
  const dish2 = MENU_ITEMS.find((m) => m.id === 'm105')!;
  const subtotal = dish1.price + dish2.price * 2;
  const gst = Math.round(subtotal * 0.05);
  return {
    id: 'BR-742190',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 28).toISOString(),
    restaurantId: rest.id,
    restaurantName: rest.name,
    restaurantImage: rest.image,
    restaurantArea: rest.area,
    items: [
      { menuItem: dish1, restaurantId: rest.id, restaurantName: rest.name, quantity: 1 },
      { menuItem: dish2, restaurantId: rest.id, restaurantName: rest.name, quantity: 2 },
    ],
    subtotal,
    deliveryFee: 0,
    platformFee: 6,
    gst,
    discount: 120,
    couponCode: 'SAVOURLY50',
    total: subtotal + 6 + gst - 120,
    customerName: 'Aarav Sharma',
    customerPhone: '9876543210',
    deliveryAddress: DEFAULT_DEMO_USER.addresses[0],
    deliveryInstructions: 'Leave at reception desk',
    paymentMethod: 'UPI',
    status: 'delivered',
    estimatedDeliveryMins: 28,
  };
}

export const ORDER_STEPS: OrderStatusStep[] = [
  'placed',
  'confirmed',
  'preparing',
  'out_for_delivery',
  'delivered',
];

interface PlaceOrderPayload {
  restaurantId: string;
  restaurantName: string;
  restaurantImage: string;
  restaurantArea: string;
  items: Order['items'];
  subtotal: number;
  deliveryFee: number;
  platformFee: number;
  gst: number;
  discount: number;
  couponCode?: string;
  total: number;
  customerName: string;
  customerPhone: string;
  deliveryAddress: Address;
  deliveryInstructions?: string;
  paymentMethod: Order['paymentMethod'];
  estimatedDeliveryMins: number;
}

interface AuthContextValue {
  user: DemoUser | null;
  favorites: string[];
  selectedLocation: { city: string; area: string };
  orders: Order[];
  login: (emailOrPhone: string, password: string) => { ok: boolean; error?: string };
  signup: (data: { name: string; email: string; phone: string; password: string }) => {
    ok: boolean;
    error?: string;
  };
  loginDemo: () => void;
  logout: () => void;
  addAddress: (addr: Omit<Address, 'id'>) => Address;
  toggleFavorite: (restaurantId: string, restaurantName?: string) => void;
  isFavorite: (restaurantId: string) => boolean;
  setSelectedLocation: (loc: { city: string; area: string }) => void;
  placeOrder: (payload: PlaceOrderPayload) => Order;
  advanceOrderStatus: (orderId: string) => void;
  getOrderById: (orderId: string) => Order | undefined;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { showToast } = useToast();

  const [usersDb, setUsersDb] = useState<DemoUser[]>(() => {
    const stored = readStorage<DemoUser[]>(USERS_DB_KEY, []);
    if (stored.length === 0) return [DEFAULT_DEMO_USER];
    return stored;
  });

  const [user, setUser] = useState<DemoUser | null>(() =>
    readStorage<DemoUser | null>(USER_KEY, null)
  );

  const [favorites, setFavorites] = useState<string[]>(() =>
    readStorage<string[]>(FAVORITES_KEY, ['r1', 'r3'])
  );

  const [selectedLocation, setSelectedLocationState] = useState<{ city: string; area: string }>(() =>
    readStorage(LOCATION_KEY, DELIVERY_LOCATIONS[0])
  );

  const [orders, setOrders] = useState<Order[]>(() => {
    const stored = readStorage<Order[] | null>(ORDERS_KEY, null);
    if (stored === null) return [createSeedOrder()];
    return stored;
  });

  useEffect(() => {
    writeStorage(USERS_DB_KEY, usersDb);
  }, [usersDb]);

  useEffect(() => {
    if (user) writeStorage(USER_KEY, user);
    else removeStorage(USER_KEY);
  }, [user]);

  useEffect(() => {
    writeStorage(FAVORITES_KEY, favorites);
  }, [favorites]);

  useEffect(() => {
    writeStorage(LOCATION_KEY, selectedLocation);
  }, [selectedLocation]);

  useEffect(() => {
    writeStorage(ORDERS_KEY, orders);
  }, [orders]);

  const login = (emailOrPhone: string, password: string) => {
    const key = emailOrPhone.trim().toLowerCase();
    const matched = usersDb.find(
      (u) => u.email.toLowerCase() === key || u.phone === emailOrPhone.trim()
    );
    if (!matched) {
      return { ok: false, error: 'No demo account found with that email or phone number.' };
    }
    if (matched.password && matched.password !== password) {
      return { ok: false, error: 'Incorrect password. Try "password123" for the demo account.' };
    }
    setUser(matched);
    showToast({
      type: 'success',
      title: `Welcome back, ${matched.name.split(' ')[0]}!`,
      description: 'Signed in via local demo session.',
    });
    return { ok: true };
  };

  const signup = ({
    name,
    email,
    phone,
    password,
  }: {
    name: string;
    email: string;
    phone: string;
    password: string;
  }) => {
    const normalizedEmail = email.trim().toLowerCase();
    const exists = usersDb.some(
      (u) => u.email.toLowerCase() === normalizedEmail || u.phone === phone.trim()
    );
    if (exists) {
      return { ok: false, error: 'An account with this email or phone already exists.' };
    }
    const newUser: DemoUser = {
      id: `user-${Date.now()}`,
      name: name.trim(),
      email: normalizedEmail,
      phone: phone.trim(),
      password,
      createdAt: new Date().toISOString(),
      addresses: [
        {
          id: `addr-${Date.now()}`,
          label: 'Home',
          line1: 'Apt 204, Urban Nest',
          line2: selectedLocation.area,
          city: selectedLocation.city,
          pincode: '560038',
        },
      ],
    };
    setUsersDb((prev) => [...prev, newUser]);
    setUser(newUser);
    showToast({
      type: 'success',
      title: `Welcome to Savourly, ${newUser.name.split(' ')[0]}!`,
      description: 'Your demo account is ready.',
    });
    return { ok: true };
  };

  const loginDemo = () => {
    const demo = usersDb.find((u) => u.id === DEFAULT_DEMO_USER.id) ?? DEFAULT_DEMO_USER;
    setUser(demo);
    showToast({
      type: 'success',
      title: 'Signed in as Aarav Sharma',
      description: 'Demo profile loaded with saved addresses.',
    });
  };

  const logout = () => {
    setUser(null);
    showToast({ type: 'info', title: 'Signed out' });
  };

  const addAddress = (addr: Omit<Address, 'id'>): Address => {
    const created: Address = { ...addr, id: `addr-${Date.now()}` };
    if (user) {
      const updatedUser: DemoUser = {
        ...user,
        addresses: [created, ...user.addresses],
      };
      setUser(updatedUser);
      setUsersDb((prev) => prev.map((u) => (u.id === updatedUser.id ? updatedUser : u)));
    }
    showToast({ type: 'success', title: 'Delivery address saved' });
    return created;
  };

  const toggleFavorite = (restaurantId: string, restaurantName?: string) => {
    const exists = favorites.includes(restaurantId);
    setFavorites((prev) =>
      exists ? prev.filter((id) => id !== restaurantId) : [...prev, restaurantId]
    );
    showToast({
      type: exists ? 'info' : 'success',
      title: exists
        ? `Removed ${restaurantName ?? 'restaurant'} from favourites`
        : `Saved ${restaurantName ?? 'restaurant'} to favourites`,
    });
  };

  const isFavorite = (restaurantId: string) => favorites.includes(restaurantId);

  const setSelectedLocation = (loc: { city: string; area: string }) => {
    setSelectedLocationState(loc);
    showToast({
      type: 'info',
      title: `Delivering to ${loc.area}`,
      description: loc.city,
    });
  };

  const placeOrder = (payload: PlaceOrderPayload): Order => {
    const newOrder: Order = {
      ...payload,
      id: generateOrderId(),
      createdAt: new Date().toISOString(),
      status: 'placed',
    };
    setOrders((prev) => [newOrder, ...prev]);
    return newOrder;
  };

  const advanceOrderStatus = (orderId: string) => {
    setOrders((prev) =>
      prev.map((order) => {
        if (order.id !== orderId) return order;
        const idx = ORDER_STEPS.indexOf(order.status);
        if (idx === -1 || idx >= ORDER_STEPS.length - 1) return order;
        return { ...order, status: ORDER_STEPS[idx + 1] };
      })
    );
  };

  const getOrderById = (orderId: string) => orders.find((o) => o.id === orderId);

  return (
    <AuthContext.Provider
      value={{
        user,
        favorites,
        selectedLocation,
        orders,
        login,
        signup,
        loginDemo,
        logout,
        addAddress,
        toggleFavorite,
        isFavorite,
        setSelectedLocation,
        placeOrder,
        advanceOrderStatus,
        getOrderById,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

