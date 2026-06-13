export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  comparePrice?: number;
  images: string[];
  category: string;
  tags: string[];
  weight: string;
  inStock: boolean;
  stockCount: number;
  isFeatured: boolean;
  rating: number;
  reviewCount: number;
  ingredients: string[];
  usage: string;
  shelfLife: string;
  createdAt: string;
  updatedAt: string;
}

export interface CartItem {
  id: string;
  productId: string;
  slug: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  weight: string;
}

export interface PaymentTransaction {
  id: string;
  type: "payment" | "refund" | "partial_refund";
  amount: number;
  status: "success" | "failed" | "pending";
  method: string;
  reference: string;
  description: string;
  createdAt: string;
}

export interface Order {
  id: string;
  userId?: string;
  items: CartItem[];
  total: number;
  subtotal: number;
  shipping: number;
  discount: number;
  couponCode?: string;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  transactions: PaymentTransaction[];
  shippingAddress: Address;
  billingAddress: Address;
  email: string;
  phone: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface StockTransaction {
  id: string;
  productId: string;
  productName: string;
  productImage: string;
  change: number;
  previousStock: number;
  newStock: number;
  type: "manual" | "order" | "refund" | "restock";
  reason: string;
  createdBy: string;
  createdAt: string;
}

export type OrderStatus = "pending" | "confirmed" | "processing" | "shipped" | "delivered" | "cancelled" | "refunded";

export type PaymentMethod = "razorpay" | "stripe" | "cod";

export type PaymentStatus = "pending" | "paid" | "failed" | "refunded";

export interface Address {
  line1: string;
  line2?: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
}

export interface User {
  id: string;
  email: string;
  name?: string;
  role: "admin" | "customer";
  avatar?: string;
}

export interface Coupon {
  id: string;
  code: string;
  type: "percentage" | "fixed";
  value: number;
  minOrder: number;
  maxUses: number;
  usedCount: number;
  expiresAt: string;
  isActive: boolean;
}

export interface Review {
  id: string;
  productId: string;
  userId?: string;
  name: string;
  rating: number;
  title: string;
  comment: string;
  createdAt: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  image: string;
  author: string;
  tags: string[];
  publishedAt: string;
  createdAt: string;
}

export interface HomepageContent {
  heroTitle: string;
  heroSubtitle: string;
  heroCTA: string;
  featuredTitle: string;
  featuredSubtitle: string;
  aboutTitle: string;
  aboutContent: string;
  testimonials: Testimonial[];
}

export interface Testimonial {
  id: string;
  name: string;
  content: string;
  rating: number;
  avatar?: string;
}

export interface MediaFile {
  id: string;
  url: string;
  name: string;
  type: string;
  size: number;
  createdAt: string;
}

export interface SEOSettings {
  title: string;
  description: string;
  keywords: string;
  ogImage: string;
  ogTitle: string;
  ogDescription: string;
}

export interface Analytics {
  totalRevenue: number;
  totalOrders: number;
  totalUsers: number;
  totalProducts: number;
  revenueToday: number;
  ordersToday: number;
  recentOrders: Order[];
  topProducts: Product[];
  revenueByMonth: { month: string; revenue: number }[];
}
