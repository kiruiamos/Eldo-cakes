export type PageRoute =
  | 'home'
  | 'cakes'
  | 'cake'
  | 'cart'
  | 'about'
  | 'contact'
  | 'admin';

export type OrderStatus =
  | 'Pending'
  | 'Confirmed'
  | 'Baking'
  | 'Delivered'
  | 'Cancelled';

export interface Category {
  id: number;
  name: string;
  description: string;
}

export interface QualityTier {
  id: number;
  name: 'Classic' | 'Premium' | 'Deluxe';
  description: string;
  min_price_hint: number;
  max_price_hint: number;
}

export interface CakeSize {
  id: number;
  cake_id: number;
  size_label: string;
  price: number;
}

export interface Cake {
  id: number;
  name: string;
  description: string;
  category_id: number;
  tier_id: number;
  flavor: string;
  image_url: string;
  is_featured: boolean;
  is_available: boolean;
  created_at: string;
  category_name: string;
  tier_name: 'Classic' | 'Premium' | 'Deluxe';
  sizes: CakeSize[];
  min_price: number;
  max_price: number;
  avg_rating: number;
  review_count: number;
}

export interface Review {
  id: number;
  cake_id: number;
  reviewer_name: string;
  rating: number;
  comment: string;
  created_at: string;
}

export interface CakeDetail extends Cake {
  reviews: Review[];
}

export interface CartItem {
  cake_id: number;
  size_id: number;
  cake_name: string;
  size_label: string;
  unit_price: number;
  quantity: number;
  image_url: string;
  tier_name: string;
}

export interface OrderItem {
  id: number;
  order_id: number;
  cake_id: number;
  size_id: number;
  cake_name: string;
  size_label: string;
  quantity: number;
  unit_price: number;
}

export interface Order {
  id: number;
  customer_id: number;
  customer_name: string;
  customer_phone: string;
  customer_email: string;
  delivery_address: string;
  delivery_date: string;
  cake_message: string;
  total_amount: number;
  status: OrderStatus;
  created_at: string;
  items: OrderItem[];
}

export interface ContactMessage {
  id: number;
  name: string;
  email: string;
  subject: string;
  message: string;
  created_at: string;
}

export interface AdminSummary {
  totalRevenue: number;
  totalOrders: number;
  pendingOrders: number;
  deliveredOrders: number;
  activeCakes: number;
  totalMessages: number;
}

export interface AdminStatus {
  configured: boolean;
  needsSetup: boolean;
  envManaged: boolean;
  defaultUsername: string;
}
