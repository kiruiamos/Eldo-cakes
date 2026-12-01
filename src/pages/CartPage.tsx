import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { CakeVisual } from '../components/CakeVisual';
import { api, formatKes } from '../lib/api';
import type { CartItem, Order, PageRoute } from '../types';

interface CartPageProps {
  items: CartItem[];
  onUpdateQty: (cakeId: number, sizeId: number, delta: number) => void;
  onRemoveItem: (cakeId: number, sizeId: number) => void;
  onClearCart: () => void;
  onNavigate: (page: PageRoute) => void;
}

export function CartPage({
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onNavigate,
}: CartPageProps) {
  const todayStr = new Date().toISOString().split('T')[0];

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [deliveryDate, setDeliveryDate] = useState(todayStr);
  const [cakeMessage, setCakeMessage] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  const subtotal = items.reduce(
    (sum, item) => sum + item.unit_price * item.quantity,
    0,
  );

  const handleCheckout = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (items.length === 0) {
      setError('Please add at least one cake before placing an order.');
      return;
    }
    if (fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (phone.trim().length < 7) {
      setError('Please enter a valid Kenyan phone number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (deliveryAddress.trim().length < 5) {
      setError('Please enter your delivery address or estate.');
      return;
    }

    setSubmitting(true);
    try {
      const order = await api.createOrder({
        full_name: fullName.trim(),
        phone: phone.trim(),
        email: email.trim(),
        delivery_address: deliveryAddress.trim(),
        delivery_date: deliveryDate,
        cake_message: cakeMessage.trim(),
        items: items.map((i) => ({
          cake_id: i.cake_id,
          size_id: i.size_id,
          quantity: i.quantity,
        })),
      });
      setConfirmedOrder(order);
      onClearCart();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to submit order.');
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmedOrder) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <div className="rounded-3xl border border-[#3E2723]/10 bg-white p-8 shadow-md">
          <div className="flex items-center gap-3 text-[#E91E63]">
            <CheckCircle2 className="h-8 w-8 shrink-0" aria-hidden="true" />
            <div>
              <p className="text-xs font-semibold uppercase">Order Confirmed</p>
              <h1 className="font-display text-3xl text-[#3E2723]">
                Order #{confirmedOrder.id} Received
              </h1>
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[#6D4C41]">
            Thank you, <strong className="text-[#3E2723]">{confirmedOrder.customer_name}</strong>. Our bakers have received your request for{' '}
            <strong className="text-[#3E2723]">{confirmedOrder.delivery_date}</strong> and will confirm via phone on{' '}
            <span className="tabular-nums">{confirmedOrder.customer_phone}</span>.
          </p>

          <div className="mt-6 space-y-3 rounded-2xl bg-[#FFF8F0] p-5 text-sm">
            <div className="flex justify-between gap-4">
              <span className="text-[#6D4C41]">Delivery Address</span>
              <span className="text-right font-medium text-[#3E2723]">
                {confirmedOrder.delivery_address}
              </span>
            </div>
            {confirmedOrder.cake_message && (
              <div className="flex justify-between gap-4">
                <span className="text-[#6D4C41]">Cake Inscription</span>
                <span className="text-right font-medium text-[#E91E63]">
                  “{confirmedOrder.cake_message}”
                </span>
              </div>
            )}
            <div className="flex justify-between gap-4">
              <span className="text-[#6D4C41]">Status</span>
              <span className="font-semibold text-[#3E2723]">{confirmedOrder.status}</span>
            </div>
          </div>

          <div className="mt-6 divide-y divide-[#3E2723]/10 border-t border-b border-[#3E2723]/10">
            {confirmedOrder.items.map((item) => (
              <div key={item.id} className="flex items-center justify-between py-3 text-sm">
                <div>
                  <p className="font-medium text-[#3E2723]">{item.cake_name}</p>
                  <p className="text-xs text-[#6D4C41] tabular-nums">
                    {item.size_label} · Qty {item.quantity}
                  </p>
                </div>
                <span className="font-semibold text-[#3E2723] tabular-nums">
                  {formatKes(item.unit_price * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-5 flex items-center justify-between text-lg font-bold text-[#3E2723]">
            <span>Total Due (Pay on Delivery / M-Pesa)</span>
            <span className="text-[#E91E63] tabular-nums">
              {formatKes(confirmedOrder.total_amount)}
            </span>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => {
                setConfirmedOrder(null);
                onNavigate('cakes');
              }}
              className="btn-order-glow cursor-pointer rounded-full px-6 py-3 text-sm font-semibold"
            >
              Order Another Cake
            </button>
            <button
              type="button"
              onClick={() => {
                setConfirmedOrder(null);
                onNavigate('home');
              }}
              className="cursor-pointer rounded-full border border-[#3E2723]/20 px-6 py-3 text-sm font-medium text-[#3E2723]"
            >
              Return Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-10 sm:px-6">
      <div className="border-b border-[#3E2723]/10 pb-6">
        <p className="text-xs font-semibold tracking-wider text-[#E91E63] uppercase">
          Fresh Bake Checkout
        </p>
        <h1 className="font-display mt-1 text-3xl text-[#3E2723] sm:text-4xl">
          Your Order Bag
        </h1>
      </div>

      {items.length === 0 ? (
        <div className="rounded-3xl border border-[#3E2723]/10 bg-white p-12 text-center shadow-xs">
          <ShoppingBag className="mx-auto h-10 w-10 text-[#E91E63]/70" aria-hidden="true" />
          <h2 className="font-display mt-4 text-2xl text-[#3E2723]">
            Your order bag is empty
          </h2>
          <p className="mt-2 text-sm text-[#6D4C41]">
            Browse our handcrafted birthday, wedding, chocolate, and fruit cakes to start your order.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('cakes')}
            className="btn-order-glow mt-6 cursor-pointer rounded-full px-7 py-3 text-sm font-semibold"
          >
            Explore Cakes Gallery
          </button>
        </div>
      ) : (
        <div className="grid items-start gap-8 lg:grid-cols-12">
          {/* Cart Items */}
          <div className="space-y-4 lg:col-span-7">
            {items.map((item) => (
              <article
                key={`${item.cake_id}-${item.size_id}`}
                className="flex flex-col gap-4 rounded-2xl border border-[#3E2723]/10 bg-white p-4 shadow-xs sm:flex-row sm:items-center"
              >
                <div className="h-24 w-28 shrink-0 overflow-hidden rounded-xl border border-[#3E2723]/8">
                  <CakeVisual
                    imageUrl={item.image_url}
                    name={item.cake_name}
                    className="h-full w-full"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <span className="text-xs font-medium text-[#6D4C41]">
                    {item.tier_name} Tier · {item.size_label}
                  </span>
                  <h2 className="truncate text-base font-semibold text-[#3E2723]">
                    {item.cake_name}
                  </h2>
                  <p className="mt-1 text-sm font-semibold text-[#E91E63] tabular-nums">
                    {formatKes(item.unit_price)} each
                  </p>
                </div>

                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <div className="flex items-center gap-1 rounded-xl border border-[#3E2723]/15 bg-[#FFF8F0] p-1">
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.cake_id, item.size_id, -1)}
                      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[#3E2723] hover:bg-white"
                      aria-label={`Decrease quantity for ${item.cake_name}`}
                    >
                      <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <span className="w-7 text-center text-sm font-semibold tabular-nums">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.cake_id, item.size_id, 1)}
                      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[#3E2723] hover:bg-white"
                      aria-label={`Increase quantity for ${item.cake_name}`}
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="text-right">
                    <span className="block text-sm font-bold text-[#3E2723] tabular-nums">
                      {formatKes(item.unit_price * item.quantity)}
                    </span>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.cake_id, item.size_id)}
                      className="mt-1 inline-flex cursor-pointer items-center gap-1 text-xs text-[#6D4C41] hover:text-[#E91E63]"
                    >
                      <Trash2 className="h-3 w-3" aria-hidden="true" />
                      <span>Remove</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}

            <div className="flex items-center justify-between rounded-2xl border border-[#3E2723]/10 bg-[#FFF1EB]/70 p-5">
              <div>
                <p className="text-sm font-semibold text-[#3E2723]">Order Subtotal</p>
                <p className="text-xs text-[#6D4C41]">
                  Free delivery at University of Eldoret & environs on orders over KES 3,500 · Pay via M-Pesa or Cash on Delivery
                </p>
              </div>
              <span className="text-2xl font-bold text-[#E91E63] tabular-nums">
                {formatKes(subtotal)}
              </span>
            </div>
          </div>

          {/* Checkout Form */}
          <form
            onSubmit={handleCheckout}
            className="space-y-4 rounded-3xl border border-[#3E2723]/10 bg-white p-6 shadow-sm lg:col-span-5"
          >
            <h2 className="font-display text-2xl text-[#3E2723]">Delivery Details</h2>

            <div>
              <label htmlFor="order-name" className="block text-xs font-medium text-[#3E2723]">
                Full Name *
              </label>
              <input
                id="order-name"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Grace Mutai"
                className="mt-1 w-full rounded-xl border border-[#3E2723]/15 bg-[#FFF8F0]/50 px-3.5 py-2.5 text-sm text-[#3E2723] focus:border-[#E91E63] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="order-phone" className="block text-xs font-medium text-[#3E2723]">
                  Phone Number *
                </label>
                <input
                  id="order-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+254 799 474 782"
                  className="mt-1 w-full rounded-xl border border-[#3E2723]/15 bg-[#FFF8F0]/50 px-3.5 py-2.5 text-sm text-[#3E2723] focus:border-[#E91E63] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="order-email" className="block text-xs font-medium text-[#3E2723]">
                  Email Address *
                </label>
                <input
                  id="order-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="grace@example.com"
                  className="mt-1 w-full rounded-xl border border-[#3E2723]/15 bg-[#FFF8F0]/50 px-3.5 py-2.5 text-sm text-[#3E2723] focus:border-[#E91E63] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="order-address" className="block text-xs font-medium text-[#3E2723]">
                Delivery Address (University of Eldoret & Environs) *
              </label>
              <input
                id="order-address"
                type="text"
                required
                value={deliveryAddress}
                onChange={(e) => setDeliveryAddress(e.target.value)}
                placeholder="e.g. University of Eldoret, Main Campus"
                className="mt-1 w-full rounded-xl border border-[#3E2723]/15 bg-[#FFF8F0]/50 px-3.5 py-2.5 text-sm text-[#3E2723] focus:border-[#E91E63] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="order-date" className="block text-xs font-medium text-[#3E2723]">
                Preferred Delivery Date *
              </label>
              <input
                id="order-date"
                type="date"
                required
                min={todayStr}
                value={deliveryDate}
                onChange={(e) => setDeliveryDate(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#3E2723]/15 bg-[#FFF8F0]/50 px-3.5 py-2.5 text-sm text-[#3E2723] tabular-nums focus:border-[#E91E63] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="order-message" className="block text-xs font-medium text-[#3E2723]">
                Custom Inscription on Cake (Optional)
              </label>
              <input
                id="order-message"
                type="text"
                maxLength={140}
                value={cakeMessage}
                onChange={(e) => setCakeMessage(e.target.value)}
                placeholder="e.g. Happy 25th Birthday Brian!"
                className="mt-1 w-full rounded-xl border border-[#3E2723]/15 bg-[#FFF8F0]/50 px-3.5 py-2.5 text-sm text-[#3E2723] focus:border-[#E91E63] focus:bg-white focus:outline-none"
              />
            </div>

            {error && (
              <div className="rounded-xl border border-[#E91E63]/30 bg-[#FFF0F5] px-3.5 py-2.5 text-xs font-medium text-[#C2185B]">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="btn-order-glow w-full cursor-pointer rounded-full px-6 py-3.5 text-sm font-semibold disabled:opacity-60"
            >
              {submitting ? 'Confirming Order...' : `Confirm Order · ${formatKes(subtotal)}`}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
