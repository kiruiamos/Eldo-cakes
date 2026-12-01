import type {
  AdminStatus,
  AdminSummary,
  Cake,
  CakeDetail,
  Category,
  ContactMessage,
  Order,
  OrderStatus,
  QualityTier,
  Review,
} from '../types';

export function formatKes(amount: number): string {
  return `KES ${Math.round(amount).toLocaleString('en-KE')}`;
}

async function requestJson<T>(url: string, options?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...(options?.headers ?? {}),
    },
    ...options,
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(
      typeof data?.error === 'string' ? data.error : 'Something went wrong. Please try again.',
    );
  }
  return data as T;
}

export const api = {
  getCategories: () => requestJson<Category[]>('/api/categories'),
  getTiers: () => requestJson<QualityTier[]>('/api/tiers'),
  getCakes: (params: {
    category?: string;
    tier?: string;
    min?: string;
    max?: string;
    search?: string;
    sort?: string;
    featured?: boolean;
  } = {}) => {
    const query = new URLSearchParams();
    if (params.category && params.category !== 'all') query.set('category', params.category);
    if (params.tier && params.tier !== 'all') query.set('tier', params.tier);
    if (params.min) query.set('min', params.min);
    if (params.max) query.set('max', params.max);
    if (params.search) query.set('search', params.search);
    if (params.sort) query.set('sort', params.sort);
    if (params.featured) query.set('featured', 'true');
    const qs = query.toString();
    return requestJson<Cake[]>(`/api/cakes${qs ? `?${qs}` : ''}`);
  },
  getCake: (id: number) => requestJson<CakeDetail>(`/api/cakes/${id}`),
  createReview: (payload: {
    cake_id: number;
    reviewer_name: string;
    rating: number;
    comment: string;
  }) =>
    requestJson<Review>('/api/reviews', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  createOrder: (payload: {
    full_name: string;
    phone: string;
    email: string;
    delivery_address: string;
    delivery_date: string;
    cake_message: string;
    items: Array<{ cake_id: number; size_id: number; quantity: number }>;
  }) =>
    requestJson<Order>('/api/orders', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  sendContact: (payload: {
    name: string;
    email: string;
    subject: string;
    message: string;
  }) =>
    requestJson<ContactMessage>('/api/contact', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  adminStatus: () => requestJson<AdminStatus>('/api/admin/status'),
  adminSetup: (username: string, password: string) =>
    requestJson<{ token: string; username: string }>('/api/admin/setup', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    }),
  adminLogin: (username: string, password: string) =>
    requestJson<{ token: string; username: string }>('/api/admin/login', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    }),
  adminSummary: (token: string) =>
    requestJson<AdminSummary>('/api/admin/summary', {
      headers: { Authorization: `Bearer ${token}` },
    }),
  adminCakes: (token: string) =>
    requestJson<Cake[]>('/api/admin/cakes', {
      headers: { Authorization: `Bearer ${token}` },
    }),
  adminUploadImage: (token: string, dataUrl: string) =>
    requestJson<{ imageUrl: string }>('/api/admin/upload', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ dataUrl }),
    }),
  adminCreateCake: (
    token: string,
    payload: {
      name: string;
      description: string;
      category_id: number;
      tier_id: number;
      flavor: string;
      image_url: string;
      is_featured: boolean;
      is_available: boolean;
      sizes: Array<{ size_label: string; price: number }>;
    },
  ) =>
    requestJson<Cake>('/api/admin/cakes', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(payload),
    }),
  adminUpdateCake: (
    token: string,
    id: number,
    payload: {
      name: string;
      description: string;
      category_id: number;
      tier_id: number;
      flavor: string;
      image_url: string;
      is_featured: boolean;
      is_available: boolean;
      sizes: Array<{ size_label: string; price: number }>;
    },
  ) =>
    requestJson<Cake>(`/api/admin/cakes/${id}`, {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(payload),
    }),
  adminDeleteCake: (token: string, id: number) =>
    requestJson<{ ok: boolean }>(`/api/admin/cakes/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    }),
  adminOrders: (token: string) =>
    requestJson<Order[]>('/api/admin/orders', {
      headers: { Authorization: `Bearer ${token}` },
    }),
  adminUpdateOrderStatus: (token: string, id: number, status: OrderStatus) =>
    requestJson<Order>(`/api/admin/orders/${id}`, {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ status }),
    }),
  adminMessages: (token: string) =>
    requestJson<ContactMessage[]>('/api/admin/messages', {
      headers: { Authorization: `Bearer ${token}` },
    }),
};
