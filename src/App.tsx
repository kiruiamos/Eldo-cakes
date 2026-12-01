import { Check, ShoppingBag } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { api } from './lib/api';
import { AboutPage } from './pages/AboutPage';
import { AdminPage } from './pages/AdminPage';
import { CakeDetailPage } from './pages/CakeDetailPage';
import { CakesPage } from './pages/CakesPage';
import { CartPage } from './pages/CartPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import type {
  Cake,
  CakeDetail,
  CakeSize,
  CartItem,
  Category,
  PageRoute,
  QualityTier,
} from './types';

function parseHashRoute(): { page: PageRoute; cakeId: number | null } {
  const raw = window.location.hash.replace(/^#/, '').trim();
  if (!raw || raw === 'home') return { page: 'home', cakeId: null };
  if (raw.startsWith('cake/')) {
    const id = Number(raw.slice('cake/'.length));
    if (Number.isInteger(id) && id > 0) {
      return { page: 'cake', cakeId: id };
    }
  }
  const valid: PageRoute[] = ['home', 'cakes', 'cart', 'about', 'contact', 'admin'];
  if (valid.includes(raw as PageRoute)) {
    return { page: raw as PageRoute, cakeId: null };
  }
  return { page: 'home', cakeId: null };
}

export default function App() {
  const initial = parseHashRoute();
  const [page, setPage] = useState<PageRoute>(initial.page);
  const [selectedCakeId, setSelectedCakeId] = useState<number | null>(initial.cakeId);
  const [galleryInitialTier, setGalleryInitialTier] = useState<string>('all');

  const [categories, setCategories] = useState<Category[]>([]);
  const [tiers, setTiers] = useState<QualityTier[]>([]);
  const [featuredCakes, setFeaturedCakes] = useState<Cake[]>([]);
  const [homeLoading, setHomeLoading] = useState(true);

  const [cart, setCart] = useState<CartItem[]>([]);
  const [toast, setToast] = useState<string | null>(null);

  // Admin JWT stored strictly in React state memory
  const [adminToken, setAdminToken] = useState<string | null>(null);
  const [adminUsername, setAdminUsername] = useState<string | null>(null);

  const loadBootstrapData = useCallback(async () => {
    setHomeLoading(true);
    try {
      const [cats, tierList, featured] = await Promise.all([
        api.getCategories(),
        api.getTiers(),
        api.getCakes({ featured: true }),
      ]);
      setCategories(cats);
      setTiers(tierList);
      setFeaturedCakes(featured);
    } catch (error) {
      console.error('Failed to load initial store data:', error);
    } finally {
      setHomeLoading(false);
    }
  }, []);

  useEffect(() => {
    loadBootstrapData();
  }, [loadBootstrapData]);

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHashRoute();
      setPage(parsed.page);
      setSelectedCakeId(parsed.cakeId);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (nextPage: PageRoute, cakeId?: number) => {
    if (nextPage === 'cakes' && page !== 'cakes') {
      setGalleryInitialTier('all');
    }
    setPage(nextPage);
    if (nextPage === 'cake' && cakeId) {
      setSelectedCakeId(cakeId);
      window.location.hash = `cake/${cakeId}`;
    } else {
      setSelectedCakeId(null);
      window.location.hash = nextPage;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExploreTier = (tierName: string) => {
    setGalleryInitialTier(tierName);
    setPage('cakes');
    setSelectedCakeId(null);
    window.location.hash = 'cakes';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCake = (cakeId: number) => {
    navigate('cake', cakeId);
  };

  const addItemToCart = (
    cake: Cake | CakeDetail,
    size: CakeSize,
    quantity: number,
  ) => {
    setCart((prev) => {
      const existing = prev.find(
        (item) => item.cake_id === cake.id && item.size_id === size.id,
      );
      if (existing) {
        return prev.map((item) =>
          item.cake_id === cake.id && item.size_id === size.id
            ? { ...item, quantity: Math.min(25, item.quantity + quantity) }
            : item,
        );
      }
      return [
        ...prev,
        {
          cake_id: cake.id,
          size_id: size.id,
          cake_name: cake.name,
          size_label: size.size_label,
          unit_price: size.price,
          quantity,
          image_url: cake.image_url,
          tier_name: cake.tier_name,
        },
      ];
    });
    setToast(`Added ${cake.name} (${size.size_label}) to Order Bag`);
    window.setTimeout(() => setToast(null), 2600);
  };

  const handleQuickAdd = (cake: Cake) => {
    const defaultSize = cake.sizes[0];
    if (!defaultSize) return;
    addItemToCart(cake, defaultSize, 1);
  };

  const handleUpdateQty = (cakeId: number, sizeId: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cake_id === cakeId && item.size_id === sizeId
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveItem = (cakeId: number, sizeId: number) => {
    setCart((prev) =>
      prev.filter((item) => !(item.cake_id === cakeId && item.size_id === sizeId)),
    );
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="flex min-h-screen flex-col bg-[#FFF8F0] text-[#3E2723]">
      <Navbar currentPage={page} cartCount={cartCount} onNavigate={navigate} />

      <main className="flex-1">
        {page === 'home' && (
          <HomePage
            featuredCakes={featuredCakes}
            tiers={tiers}
            loading={homeLoading}
            onNavigate={navigate}
            onExploreTier={handleExploreTier}
            onSelectCake={handleSelectCake}
            onQuickAdd={handleQuickAdd}
          />
        )}

        {page === 'cakes' && (
          <CakesPage
            categories={categories}
            tiers={tiers}
            initialTier={galleryInitialTier}
            onSelectCake={handleSelectCake}
            onQuickAdd={handleQuickAdd}
          />
        )}

        {page === 'cake' && selectedCakeId && (
          <CakeDetailPage
            cakeId={selectedCakeId}
            onBack={() => navigate('cakes')}
            onAddToCart={addItemToCart}
          />
        )}

        {page === 'cart' && (
          <CartPage
            items={cart}
            onUpdateQty={handleUpdateQty}
            onRemoveItem={handleRemoveItem}
            onClearCart={() => setCart([])}
            onNavigate={navigate}
          />
        )}

        {page === 'about' && <AboutPage onNavigate={navigate} />}

        {page === 'contact' && <ContactPage />}

        {page === 'admin' && (
          <AdminPage
            categories={categories}
            tiers={tiers}
            token={adminToken}
            username={adminUsername}
            onLoginSuccess={(tok, user) => {
              setAdminToken(tok);
              setAdminUsername(user);
            }}
            onLogout={() => {
              setAdminToken(null);
              setAdminUsername(null);
            }}
            onCatalogChanged={loadBootstrapData}
          />
        )}
      </main>

      <Footer onNavigate={navigate} />

      {/* Cart Feedback Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-4 bottom-4 z-50 flex items-center gap-3 rounded-2xl border border-[#3E2723]/10 bg-[#3E2723] px-4 py-3 text-xs font-medium text-white shadow-lg sm:right-6 sm:bottom-6"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#64FFDA] text-[#3E2723]">
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <span>{toast}</span>
          <button
            type="button"
            onClick={() => navigate('cart')}
            className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#E91E63] px-3 py-1 text-xs font-semibold text-white hover:bg-[#C2185B]"
          >
            <ShoppingBag className="h-3 w-3" aria-hidden="true" />
            <span>View Bag</span>
          </button>
        </div>
      )}
    </div>
  );
}
