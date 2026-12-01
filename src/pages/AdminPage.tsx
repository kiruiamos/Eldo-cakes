import {
  Check,
  Edit3,
  Lock,
  LogOut,
  Plus,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { ARTWORK_PRESETS, CakeVisual } from '../components/CakeVisual';
import { api, formatKes } from '../lib/api';
import type {
  AdminStatus,
  AdminSummary,
  Cake,
  Category,
  ContactMessage,
  Order,
  OrderStatus,
  QualityTier,
} from '../types';

interface AdminPageProps {
  categories: Category[];
  tiers: QualityTier[];
  token: string | null;
  username: string | null;
  onLoginSuccess: (token: string, username: string) => void;
  onLogout: () => void;
  onCatalogChanged: () => void;
}

const ORDER_STATUSES: OrderStatus[] = [
  'Pending',
  'Confirmed',
  'Baking',
  'Delivered',
  'Cancelled',
];

const STATUS_BADGE_COLORS: Record<OrderStatus, string> = {
  Pending: 'bg-[#FFD54F]/35 text-[#3E2723]',
  Confirmed: 'bg-[#B388FF]/25 text-[#3E2723]',
  Baking: 'bg-[#E91E63]/15 text-[#C2185B]',
  Delivered: 'bg-[#64FFDA]/35 text-[#3E2723]',
  Cancelled: 'bg-[#3E2723]/10 text-[#6D4C41]',
};

const PHOTO_PRESETS = [
  {
    value: '/src/assets/images/cake_raspberry_velvet_1796141442252.jpg',
    label: 'Photo: Raspberry Velvet',
  },
  {
    value: '/src/assets/images/cake_royal_wedding_1796141443201.jpg',
    label: 'Photo: Royal Wedding Tier',
  },
  {
    value: '/src/assets/images/cake_belgian_chocolate_1796141444383.jpg',
    label: 'Photo: Belgian Dark Chocolate',
  },
  {
    value: '/src/assets/images/cake_mango_passion_fruit_1796141443641.jpg',
    label: 'Photo: Mango Passionfruit',
  },
  {
    value: '/src/assets/images/cake_artisan_cupcakes_1796141444643.jpg',
    label: 'Photo: Gourmet Cupcakes Box',
  },
];

interface SizeDraft {
  size_label: string;
  price: string;
}

export function AdminPage({
  categories,
  tiers,
  token,
  username,
  onLoginSuccess,
  onLogout,
  onCatalogChanged,
}: AdminPageProps) {
  const [status, setStatus] = useState<AdminStatus | null>(null);
  const [statusLoading, setStatusLoading] = useState(true);

  // Auth forms
  const [loginUser, setLoginUser] = useState('admin');
  const [loginPass, setLoginPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authSubmitting, setAuthSubmitting] = useState(false);

  // Dashboard data
  const [activeTab, setActiveTab] = useState<'cakes' | 'orders' | 'messages'>('cakes');
  const [summary, setSummary] = useState<AdminSummary | null>(null);
  const [cakes, setCakes] = useState<Cake[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [dashLoading, setDashLoading] = useState(false);
  const [dashError, setDashError] = useState<string | null>(null);
  const [dashToast, setDashToast] = useState<string | null>(null);

  // Cake Editor State
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingCakeId, setEditingCakeId] = useState<number | null>(null);
  const [cakeName, setCakeName] = useState('');
  const [cakeCategoryId, setCakeCategoryId] = useState<number>(1);
  const [cakeTierId, setCakeTierId] = useState<number>(1);
  const [cakeFlavor, setCakeFlavor] = useState('');
  const [cakeDescription, setCakeDescription] = useState('');
  const [cakeImageUrl, setCakeImageUrl] = useState(PHOTO_PRESETS[0].value);
  const [cakeFeatured, setCakeFeatured] = useState(false);
  const [cakeAvailable, setCakeAvailable] = useState(true);
  const [cakeSizes, setCakeSizes] = useState<SizeDraft[]>([
    { size_label: '1kg', price: '1800' },
  ]);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [savingCake, setSavingCake] = useState(false);

  useEffect(() => {
    api
      .adminStatus()
      .then((s) => {
        setStatus(s);
        setLoginUser(s.defaultUsername || 'admin');
      })
      .catch(() => {
        setStatus({ configured: true, needsSetup: false, envManaged: false, defaultUsername: 'admin' });
      })
      .finally(() => setStatusLoading(false));
  }, []);

  const loadDashboard = useCallback(async (authToken: string) => {
    setDashLoading(true);
    setDashError(null);
    try {
      const [sum, allCakes, allOrders, allMessages] = await Promise.all([
        api.adminSummary(authToken),
        api.adminCakes(authToken),
        api.adminOrders(authToken),
        api.adminMessages(authToken),
      ]);
      setSummary(sum);
      setCakes(allCakes);
      setOrders(allOrders);
      setMessages(allMessages);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to load dashboard.';
      setDashError(msg);
      if (msg.toLowerCase().includes('session') || msg.toLowerCase().includes('authentication')) {
        onLogout();
      }
    } finally {
      setDashLoading(false);
    }
  }, [onLogout]);

  useEffect(() => {
    if (token) {
      loadDashboard(token);
    }
  }, [token, loadDashboard]);

  const showToast = (msg: string) => {
    setDashToast(msg);
    window.setTimeout(() => setDashToast(null), 2600);
  };

  const handleSetupSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    if (loginPass.length < 8) {
      setAuthError('Password must be at least 8 characters long.');
      return;
    }
    if (loginPass !== confirmPass) {
      setAuthError('Passwords do not match.');
      return;
    }
    setAuthSubmitting(true);
    try {
      const res = await api.adminSetup(loginUser.trim(), loginPass);
      setStatus({ configured: true, needsSetup: false, envManaged: false, defaultUsername: res.username });
      setLoginPass('');
      setConfirmPass('');
      onLoginSuccess(res.token, res.username);
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Setup failed.');
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleLoginSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthSubmitting(true);
    try {
      const res = await api.adminLogin(loginUser.trim(), loginPass);
      setLoginPass('');
      onLoginSuccess(res.token, res.username);
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Invalid credentials.');
    } finally {
      setAuthSubmitting(false);
    }
  };

  const openCreateCake = () => {
    setEditingCakeId(null);
    setCakeName('');
    setCakeCategoryId(categories[0]?.id ?? 1);
    setCakeTierId(tiers[0]?.id ?? 1);
    setCakeFlavor('');
    setCakeDescription('');
    setCakeImageUrl(PHOTO_PRESETS[0].value);
    setCakeFeatured(false);
    setCakeAvailable(true);
    setCakeSizes([
      { size_label: '1kg', price: '1600' },
      { size_label: '2kg', price: '2900' },
    ]);
    setEditorOpen(true);
  };

  const openEditCake = (cake: Cake) => {
    setEditingCakeId(cake.id);
    setCakeName(cake.name);
    setCakeCategoryId(cake.category_id);
    setCakeTierId(cake.tier_id);
    setCakeFlavor(cake.flavor);
    setCakeDescription(cake.description);
    setCakeImageUrl(cake.image_url);
    setCakeFeatured(cake.is_featured);
    setCakeAvailable(cake.is_available);
    setCakeSizes(
      cake.sizes.length > 0
        ? cake.sizes.map((s) => ({ size_label: s.size_label, price: String(s.price) }))
        : [{ size_label: '1kg', price: '1600' }],
    );
    setEditorOpen(true);
  };

  const handleImageUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !token) return;
    if (file.size > 2 * 1024 * 1024) {
      setDashError('Please select an image smaller than 2 MB.');
      return;
    }

    setUploadingImage(true);
    setDashError(null);
    try {
      const dataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result));
        reader.onerror = () => reject(new Error('Could not read file.'));
        reader.readAsDataURL(file);
      });
      const res = await api.adminUploadImage(token, dataUrl);
      setCakeImageUrl(res.imageUrl);
      showToast('Image uploaded successfully.');
    } catch (err) {
      setDashError(err instanceof Error ? err.message : 'Image upload failed.');
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSaveCake = async (e: FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setDashError(null);

    const parsedSizes = cakeSizes
      .map((s) => ({
        size_label: s.size_label.trim(),
        price: Number(s.price),
      }))
      .filter((s) => s.size_label.length > 0 && !Number.isNaN(s.price));

    if (parsedSizes.length === 0) {
      setDashError('Please add at least one size and KES price.');
      return;
    }

    setSavingCake(true);
    try {
      const payload = {
        name: cakeName.trim(),
        description: cakeDescription.trim(),
        category_id: cakeCategoryId,
        tier_id: cakeTierId,
        flavor: cakeFlavor.trim(),
        image_url: cakeImageUrl.trim(),
        is_featured: cakeFeatured,
        is_available: cakeAvailable,
        sizes: parsedSizes,
      };

      if (editingCakeId) {
        await api.adminUpdateCake(token, editingCakeId, payload);
        showToast('Cake updated.');
      } else {
        await api.adminCreateCake(token, payload);
        showToast('New cake added to catalog.');
      }
      setEditorOpen(false);
      await loadDashboard(token);
      onCatalogChanged();
    } catch (err) {
      setDashError(err instanceof Error ? err.message : 'Unable to save cake.');
    } finally {
      setSavingCake(false);
    }
  };

  const handleDeleteCake = async (id: number) => {
    if (!token) return;
    setDashError(null);
    try {
      await api.adminDeleteCake(token, id);
      showToast('Cake removed from catalog.');
      await loadDashboard(token);
      onCatalogChanged();
    } catch (err) {
      setDashError(err instanceof Error ? err.message : 'Unable to delete cake.');
    }
  };

  const handleStatusChange = async (orderId: number, nextStatus: OrderStatus) => {
    if (!token) return;
    setDashError(null);
    try {
      const updated = await api.adminUpdateOrderStatus(token, orderId, nextStatus);
      setOrders((prev) => prev.map((o) => (o.id === orderId ? updated : o)));
      const sum = await api.adminSummary(token);
      setSummary(sum);
      showToast(`Order #${orderId} updated to ${nextStatus}.`);
    } catch (err) {
      setDashError(err instanceof Error ? err.message : 'Unable to update order status.');
    }
  };

  if (statusLoading) {
    return (
      <div className="mx-auto max-w-md px-4 py-20 text-center text-sm text-[#6D4C41]">
        Checking admin session...
      </div>
    );
  }

  // Unauthenticated view: First-run Setup OR Login
  if (!token) {
    return (
      <div className="mx-auto max-w-md px-4 py-14 sm:px-6">
        <div className="rounded-3xl border border-[#3E2723]/10 bg-white p-8 shadow-md">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FFF0F5] text-[#E91E63]">
              <Lock className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#E91E63] uppercase">
                ELDO CAKES Bakery Portal
              </p>
              <h1 className="font-display text-2xl text-[#3E2723]">
                {status?.needsSetup ? 'Claim Admin Account' : 'Admin Sign In'}
              </h1>
            </div>
          </div>

          {status?.needsSetup ? (
            <form onSubmit={handleSetupSubmit} className="mt-6 space-y-4">
              <p className="text-xs leading-relaxed text-[#6D4C41]">
                Create your bakery administrator username and password to manage cakes, orders, and customer inquiries.
              </p>

              <div>
                <label htmlFor="setup-user" className="block text-xs font-medium text-[#3E2723]">
                  Admin Username
                </label>
                <input
                  id="setup-user"
                  type="text"
                  required
                  value={loginUser}
                  onChange={(e) => setLoginUser(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#3E2723]/15 bg-[#FFF8F0]/50 px-3.5 py-2.5 text-sm text-[#3E2723] focus:border-[#E91E63] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="setup-pass" className="block text-xs font-medium text-[#3E2723]">
                  New Password (min 8 chars)
                </label>
                <input
                  id="setup-pass"
                  type="password"
                  required
                  minLength={8}
                  value={loginPass}
                  onChange={(e) => setLoginPass(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#3E2723]/15 bg-[#FFF8F0]/50 px-3.5 py-2.5 text-sm text-[#3E2723] focus:border-[#E91E63] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="setup-confirm" className="block text-xs font-medium text-[#3E2723]">
                  Confirm Password
                </label>
                <input
                  id="setup-confirm"
                  type="password"
                  required
                  minLength={8}
                  value={confirmPass}
                  onChange={(e) => setConfirmPass(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#3E2723]/15 bg-[#FFF8F0]/50 px-3.5 py-2.5 text-sm text-[#3E2723] focus:border-[#E91E63] focus:bg-white focus:outline-none"
                />
              </div>

              {authError && (
                <p className="rounded-xl bg-[#FFF0F5] px-3 py-2 text-xs font-medium text-[#C2185B]">
                  {authError}
                </p>
              )}

              <button
                type="submit"
                disabled={authSubmitting}
                className="w-full cursor-pointer rounded-full bg-gradient-to-r from-[#E91E63] to-[#C2185B] px-6 py-3 text-sm font-semibold text-white shadow-sm disabled:opacity-60"
              >
                {authSubmitting ? 'Creating Account...' : 'Create Admin Account'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleLoginSubmit} className="mt-6 space-y-4">
              <div>
                <label htmlFor="login-user" className="block text-xs font-medium text-[#3E2723]">
                  Username
                </label>
                <input
                  id="login-user"
                  type="text"
                  required
                  value={loginUser}
                  onChange={(e) => setLoginUser(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#3E2723]/15 bg-[#FFF8F0]/50 px-3.5 py-2.5 text-sm text-[#3E2723] focus:border-[#E91E63] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="login-pass" className="block text-xs font-medium text-[#3E2723]">
                  Password
                </label>
                <input
                  id="login-pass"
                  type="password"
                  required
                  value={loginPass}
                  onChange={(e) => setLoginPass(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#3E2723]/15 bg-[#FFF8F0]/50 px-3.5 py-2.5 text-sm text-[#3E2723] focus:border-[#E91E63] focus:bg-white focus:outline-none"
                />
              </div>

              {authError && (
                <p className="rounded-xl bg-[#FFF0F5] px-3 py-2 text-xs font-medium text-[#C2185B]">
                  {authError}
                </p>
              )}

              <button
                type="submit"
                disabled={authSubmitting}
                className="w-full cursor-pointer rounded-full bg-gradient-to-r from-[#E91E63] to-[#C2185B] px-6 py-3 text-sm font-semibold text-white shadow-sm disabled:opacity-60"
              >
                {authSubmitting ? 'Signing In...' : 'Sign In'}
              </button>
            </form>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-10 sm:px-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#3E2723]/10 pb-6 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-semibold tracking-wider text-[#E91E63] uppercase">
            Bakery Operations · Signed in as {username}
          </p>
          <h1 className="font-display mt-1 text-3xl text-[#3E2723]">
            Admin Dashboard
          </h1>
        </div>

        <button
          type="button"
          onClick={onLogout}
          className="inline-flex cursor-pointer items-center gap-2 self-start rounded-full border border-[#3E2723]/20 bg-white px-4 py-2 text-xs font-medium text-[#3E2723] hover:border-[#E91E63] hover:text-[#E91E63]"
        >
          <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Sign Out</span>
        </button>
      </div>

      {/* Feedback Banner */}
      {dashError && (
        <div className="rounded-2xl border border-[#E91E63]/30 bg-[#FFF0F5] px-4 py-3 text-xs font-medium text-[#C2185B]">
          {dashError}
        </div>
      )}
      {dashToast && (
        <div className="flex items-center gap-2 rounded-2xl bg-[#64FFDA]/30 px-4 py-3 text-xs font-semibold text-[#3E2723]">
          <Check className="h-4 w-4 text-[#E91E63]" aria-hidden="true" />
          <span>{dashToast}</span>
        </div>
      )}

      {/* Sales Summary Cards */}
      {summary && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-[#3E2723]/10 bg-white p-5 shadow-xs">
            <span className="text-xs font-medium text-[#6D4C41]">Total Revenue</span>
            <p className="mt-1 text-2xl font-bold text-[#E91E63] tabular-nums">
              {formatKes(summary.totalRevenue)}
            </p>
          </div>
          <div className="rounded-2xl border border-[#3E2723]/10 bg-white p-5 shadow-xs">
            <span className="text-xs font-medium text-[#6D4C41]">Total Orders</span>
            <p className="mt-1 text-2xl font-bold text-[#3E2723] tabular-nums">
              {summary.totalOrders}{' '}
              <span className="text-xs font-normal text-[#6D4C41]">
                ({summary.pendingOrders} pending)
              </span>
            </p>
          </div>
          <div className="rounded-2xl border border-[#3E2723]/10 bg-white p-5 shadow-xs">
            <span className="text-xs font-medium text-[#6D4C41]">Active Cakes</span>
            <p className="mt-1 text-2xl font-bold text-[#3E2723] tabular-nums">
              {summary.activeCakes}
            </p>
          </div>
          <div className="rounded-2xl border border-[#3E2723]/10 bg-white p-5 shadow-xs">
            <span className="text-xs font-medium text-[#6D4C41]">Customer Messages</span>
            <p className="mt-1 text-2xl font-bold text-[#3E2723] tabular-nums">
              {summary.totalMessages}
            </p>
          </div>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="inline-flex rounded-xl border border-[#3E2723]/10 bg-white p-1">
          {(
            [
              { id: 'cakes', label: `Cakes (${cakes.length})` },
              { id: 'orders', label: `Orders (${orders.length})` },
              { id: 'messages', label: `Messages (${messages.length})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`cursor-pointer whitespace-nowrap rounded-lg px-4 py-2 text-xs font-medium transition-colors ${
                activeTab === tab.id
                  ? 'bg-[#E91E63] text-white'
                  : 'text-[#3E2723] hover:bg-[#FFF8F0]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'cakes' && (
          <button
            type="button"
            onClick={openCreateCake}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-[#E91E63] to-[#C2185B] px-5 py-2.5 text-xs font-semibold text-white shadow-sm"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Add New Cake</span>
          </button>
        )}
      </div>

      {/* Add / Edit Cake Drawer Form */}
      {editorOpen && activeTab === 'cakes' && (
        <form
          onSubmit={handleSaveCake}
          className="space-y-5 rounded-3xl border border-[#E91E63]/25 bg-white p-6 shadow-md"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl text-[#3E2723]">
              {editingCakeId ? 'Edit Cake' : 'Add New Cake'}
            </h2>
            <button
              type="button"
              onClick={() => setEditorOpen(false)}
              className="cursor-pointer rounded-lg p-1.5 text-[#6D4C41] hover:bg-[#FFF8F0]"
              aria-label="Close editor"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="sm:col-span-2">
              <label htmlFor="cake-name" className="block text-xs font-medium text-[#3E2723]">
                Cake Name *
              </label>
              <input
                id="cake-name"
                type="text"
                required
                value={cakeName}
                onChange={(e) => setCakeName(e.target.value)}
                placeholder="e.g. Eldoret Berry Delight"
                className="mt-1 w-full rounded-xl border border-[#3E2723]/15 bg-[#FFF8F0]/50 px-3.5 py-2 text-sm text-[#3E2723]"
              />
            </div>

            <div>
              <label htmlFor="cake-cat" className="block text-xs font-medium text-[#3E2723]">
                Category *
              </label>
              <select
                id="cake-cat"
                value={cakeCategoryId}
                onChange={(e) => setCakeCategoryId(Number(e.target.value))}
                className="mt-1 w-full rounded-xl border border-[#3E2723]/15 bg-[#FFF8F0]/50 px-3.5 py-2 text-sm text-[#3E2723]"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="cake-tier" className="block text-xs font-medium text-[#3E2723]">
                Quality Tier *
              </label>
              <select
                id="cake-tier"
                value={cakeTierId}
                onChange={(e) => setCakeTierId(Number(e.target.value))}
                className="mt-1 w-full rounded-xl border border-[#3E2723]/15 bg-[#FFF8F0]/50 px-3.5 py-2 text-sm text-[#3E2723]"
              >
                {tiers.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="cake-flavor" className="block text-xs font-medium text-[#3E2723]">
                Flavor Profile *
              </label>
              <input
                id="cake-flavor"
                type="text"
                required
                value={cakeFlavor}
                onChange={(e) => setCakeFlavor(e.target.value)}
                placeholder="e.g. Vanilla Bean & Strawberry Compote"
                className="mt-1 w-full rounded-xl border border-[#3E2723]/15 bg-[#FFF8F0]/50 px-3.5 py-2 text-sm text-[#3E2723]"
              />
            </div>

            <div>
              <label htmlFor="cake-preset" className="block text-xs font-medium text-[#3E2723]">
                Cake Image (Upload or Select Preset)
              </label>
              <div className="mt-1 flex flex-wrap gap-2">
                <select
                  id="cake-preset"
                  value={
                    [...PHOTO_PRESETS, ...ARTWORK_PRESETS].some((p) => p.value === cakeImageUrl)
                      ? cakeImageUrl
                      : ''
                  }
                  onChange={(e) => {
                    if (e.target.value) setCakeImageUrl(e.target.value);
                  }}
                  className="flex-1 rounded-xl border border-[#3E2723]/15 bg-[#FFF8F0]/50 px-3 py-2 text-xs text-[#3E2723]"
                >
                  <option value="">Custom uploaded / URL</option>
                  {PHOTO_PRESETS.map((p) => (
                    <option key={p.value} value={p.value}>
                      {p.label}
                    </option>
                  ))}
                  {ARTWORK_PRESETS.map((p) => (
                    <option key={p.value} value={p.value}>
                      Artwork: {p.label}
                    </option>
                  ))}
                </select>

                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#3E2723]/20 bg-[#FFF8F0] px-3 py-2 text-xs font-medium text-[#3E2723] hover:bg-[#FFF0F5]">
                  <Upload className="h-3.5 w-3.5 text-[#E91E63]" aria-hidden="true" />
                  <span>{uploadingImage ? 'Uploading...' : 'Upload File'}</span>
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={handleImageUpload}
                    className="sr-only"
                  />
                </label>
              </div>
            </div>
          </div>

          <div>
            <label htmlFor="cake-desc" className="block text-xs font-medium text-[#3E2723]">
              Description *
            </label>
            <textarea
              id="cake-desc"
              rows={2}
              required
              value={cakeDescription}
              onChange={(e) => setCakeDescription(e.target.value)}
              placeholder="Describe the sponge, filling, frosting, and ideal occasion..."
              className="mt-1 w-full rounded-xl border border-[#3E2723]/15 bg-[#FFF8F0]/50 px-3.5 py-2 text-sm text-[#3E2723]"
            />
          </div>

          {/* Sizes & Prices */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#3E2723]">Sizes & KES Prices *</span>
              <button
                type="button"
                onClick={() =>
                  setCakeSizes((prev) => [...prev, { size_label: '', price: '' }])
                }
                className="cursor-pointer text-xs font-medium text-[#E91E63] hover:underline"
              >
                + Add Size Option
              </button>
            </div>
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {cakeSizes.map((s, idx) => (
                <div key={idx} className="flex items-center gap-2 rounded-xl bg-[#FFF8F0] p-2">
                  <input
                    type="text"
                    required
                    value={s.size_label}
                    onChange={(e) =>
                      setCakeSizes((prev) =>
                        prev.map((row, i) =>
                          i === idx ? { ...row, size_label: e.target.value } : row,
                        ),
                      )
                    }
                    placeholder="e.g. 1kg"
                    className="w-24 rounded-lg border border-[#3E2723]/15 bg-white px-2.5 py-1.5 text-xs"
                  />
                  <input
                    type="number"
                    required
                    min={100}
                    value={s.price}
                    onChange={(e) =>
                      setCakeSizes((prev) =>
                        prev.map((row, i) =>
                          i === idx ? { ...row, price: e.target.value } : row,
                        ),
                      )
                    }
                    placeholder="KES"
                    className="w-28 rounded-lg border border-[#3E2723]/15 bg-white px-2.5 py-1.5 text-xs tabular-nums"
                  />
                  {cakeSizes.length > 1 && (
                    <button
                      type="button"
                      onClick={() =>
                        setCakeSizes((prev) => prev.filter((_, i) => i !== idx))
                      }
                      className="cursor-pointer p-1 text-[#6D4C41] hover:text-[#E91E63]"
                      aria-label="Remove size"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#3E2723]/10 pt-4">
            <div className="flex items-center gap-6">
              <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-[#3E2723]">
                <input
                  type="checkbox"
                  checked={cakeFeatured}
                  onChange={(e) => setCakeFeatured(e.target.checked)}
                  className="accent-[#E91E63]"
                />
                <span>Featured on Home</span>
              </label>

              <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-[#3E2723]">
                <input
                  type="checkbox"
                  checked={cakeAvailable}
                  onChange={(e) => setCakeAvailable(e.target.checked)}
                  className="accent-[#E91E63]"
                />
                <span>Available in Gallery</span>
              </label>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setEditorOpen(false)}
                className="cursor-pointer rounded-full border border-[#3E2723]/20 px-5 py-2 text-xs font-medium text-[#3E2723]"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={savingCake}
                className="cursor-pointer rounded-full bg-gradient-to-r from-[#E91E63] to-[#C2185B] px-6 py-2 text-xs font-semibold text-white shadow-sm disabled:opacity-60"
              >
                {savingCake ? 'Saving...' : editingCakeId ? 'Save Changes' : 'Create Cake'}
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Tab Content */}
      {dashLoading ? (
        <div className="h-48 animate-pulse rounded-2xl bg-white" />
      ) : activeTab === 'cakes' ? (
        <div className="overflow-x-auto rounded-2xl border border-[#3E2723]/10 bg-white shadow-xs">
          <table className="w-full min-w-[720px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#3E2723]/10 bg-[#FFF8F0]/70 text-xs font-semibold text-[#6D4C41]">
                <th className="px-4 py-3">Cake</th>
                <th className="px-4 py-3">Category · Tier</th>
                <th className="px-4 py-3">Starting Price</th>
                <th className="px-4 py-3">Visibility</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#3E2723]/8">
              {cakes.map((cake) => (
                <tr key={cake.id} className="hover:bg-[#FFF8F0]/40">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="h-12 w-16 shrink-0 overflow-hidden rounded-lg border border-[#3E2723]/10">
                        <CakeVisual
                          imageUrl={cake.image_url}
                          name={cake.name}
                          className="h-full w-full"
                        />
                      </div>
                      <div>
                        <p className="font-semibold text-[#3E2723]">{cake.name}</p>
                        <p className="text-xs text-[#6D4C41]">{cake.flavor}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs text-[#6D4C41]">
                    {cake.category_name} · {cake.tier_name}
                  </td>
                  <td className="px-4 py-3 font-semibold text-[#3E2723] tabular-nums">
                    {formatKes(cake.min_price)}
                  </td>
                  <td className="px-4 py-3 text-xs text-[#6D4C41]">
                    {cake.is_available ? 'Visible' : 'Hidden'}
                    {cake.is_featured ? ' · Featured' : ''}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openEditCake(cake)}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#3E2723]/15 px-2.5 py-1.5 text-xs font-medium text-[#3E2723] hover:border-[#E91E63] hover:text-[#E91E63]"
                      >
                        <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteCake(cake.id)}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#3E2723]/15 px-2.5 py-1.5 text-xs font-medium text-[#C2185B] hover:bg-[#FFF0F5]"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : activeTab === 'orders' ? (
        <div className="space-y-4">
          {orders.map((order) => (
            <article
              key={order.id}
              className="rounded-2xl border border-[#3E2723]/10 bg-white p-5 shadow-xs"
            >
              <div className="flex flex-col justify-between gap-4 border-b border-[#3E2723]/8 pb-4 sm:flex-row sm:items-center">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base font-bold text-[#3E2723] tabular-nums">
                      Order #{order.id}
                    </h3>
                    <span
                      className={`rounded-md px-2 py-0.5 text-xs font-semibold ${
                        STATUS_BADGE_COLORS[order.status]
                      }`}
                    >
                      {order.status}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#6D4C41]">
                    {order.customer_name} · {order.customer_phone} · Delivery:{' '}
                    <span className="font-medium text-[#3E2723] tabular-nums">
                      {order.delivery_date}
                    </span>
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-lg font-bold text-[#E91E63] tabular-nums">
                    {formatKes(order.total_amount)}
                  </span>
                  <label htmlFor={`status-${order.id}`} className="sr-only">
                    Update status for Order #{order.id}
                  </label>
                  <select
                    id={`status-${order.id}`}
                    value={order.status}
                    onChange={(e) =>
                      handleStatusChange(order.id, e.target.value as OrderStatus)
                    }
                    className="cursor-pointer rounded-xl border border-[#3E2723]/15 bg-[#FFF8F0] px-3 py-1.5 text-xs font-medium text-[#3E2723]"
                  >
                    {ORDER_STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-3 grid gap-4 text-xs text-[#6D4C41] sm:grid-cols-2">
                <div>
                  <p>
                    <strong className="text-[#3E2723]">Address:</strong>{' '}
                    {order.delivery_address}
                  </p>
                  {order.cake_message && (
                    <p className="mt-1">
                      <strong className="text-[#3E2723]">Cake Inscription:</strong> “
                      {order.cake_message}”
                    </p>
                  )}
                </div>
                <div>
                  <strong className="text-[#3E2723]">Items:</strong>
                  <ul className="mt-1 space-y-0.5 tabular-nums">
                    {order.items.map((item) => (
                      <li key={item.id}>
                        {item.quantity}× {item.cake_name} ({item.size_label}) —{' '}
                        {formatKes(item.unit_price * item.quantity)}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {messages.length === 0 ? (
            <div className="rounded-2xl border border-[#3E2723]/10 bg-white p-10 text-center text-sm text-[#6D4C41]">
              No customer messages yet.
            </div>
          ) : (
            messages.map((msg) => (
              <article
                key={msg.id}
                className="rounded-2xl border border-[#3E2723]/10 bg-white p-5 shadow-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold text-[#3E2723]">{msg.subject}</h3>
                  <span className="text-xs text-[#6D4C41] tabular-nums">
                    {new Date(msg.created_at).toLocaleDateString('en-KE')}
                  </span>
                </div>
                <p className="mt-1 text-xs font-medium text-[#E91E63]">
                  {msg.name} · {msg.email}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#6D4C41]">{msg.message}</p>
              </article>
            ))
          )}
        </div>
      )}
    </div>
  );
}
