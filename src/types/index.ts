export interface Restaurant {
  id: string;
  name: string;
  image: string;
  coverImage: string;
  rating: number;
  reviewCount: string;
  cuisines: string[];
  deliveryTimeMins: number;
  deliveryTimeLabel: string;
  priceForTwo: number;
  area: string;
  city: string;
  distanceKm: number;
  isVegOnly: boolean;
  offerBadge?: string;
  featured?: boolean;
  popularityScore: number;
  fssaiLicense: string;
  openHours: string;
  description: string;
}

export interface MenuItem {
  id: string;
  restaurantId: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  isVeg: boolean;
  isBestseller?: boolean;
  spiceLevel?: 'Mild' | 'Medium' | 'Spicy';
  serves?: string;
  rating?: number;
}

export interface FoodCategory {
  id: string;
  name: string;
  image: string;
  subtitle: string;
}

export interface CravingOption {
  id: string;
  slug: string;
  title: string;
  moodTag: string;
  description: string;
  image: string;
  suggestedCuisine: string;
}

export interface BiteStory {
  id: string;
  slug: string;
  title: string;
  category: string;
  readTime: string;
  publishedAt: string;
  excerpt: string;
  image: string;
  featuredKitchen: string;
  restaurantId: string;
}

export interface Offer {
  code: string;
  title: string;
  description: string;
  discountType: 'flat' | 'percent' | 'freedel';
  discountValue: number;
  maxDiscount?: number;
  minOrder: number;
  tag: string;
  validTill: string;
}

export interface CartItem {
  menuItem: MenuItem;
  restaurantId: string;
  restaurantName: string;
  quantity: number;
}

export interface Address {
  id: string;
  label: 'Home' | 'Work' | 'Other';
  line1: string;
  line2?: string;
  landmark?: string;
  city: string;
  pincode: string;
}

export interface DemoUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  password?: string;
  addresses: Address[];
  createdAt: string;
}

export type OrderStatusStep =
  | 'placed'
  | 'confirmed'
  | 'preparing'
  | 'out_for_delivery'
  | 'delivered';

export interface Order {
  id: string;
  createdAt: string;
  restaurantId: string;
  restaurantName: string;
  restaurantImage: string;
  restaurantArea: string;
  items: CartItem[];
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
  paymentMethod: 'COD' | 'UPI' | 'CARD';
  status: OrderStatusStep;
  estimatedDeliveryMins: number;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  title: string;
  description?: string;
}

