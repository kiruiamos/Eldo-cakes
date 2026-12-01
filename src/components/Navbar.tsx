import { Menu, ShoppingBag, X } from 'lucide-react';
import { useState } from 'react';
import type { PageRoute } from '../types';

interface NavbarProps {
  currentPage: PageRoute;
  cartCount: number;
  onNavigate: (page: PageRoute) => void;
}

const NAV_LINKS: Array<{ id: PageRoute; label: string }> = [
  { id: 'home', label: 'Home' },
  { id: 'cakes', label: 'Cakes' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
  { id: 'admin', label: 'Admin' },
];

export function Navbar({ currentPage, cartCount, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (page: PageRoute) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#3E2723]/10 bg-[#FFF8F0]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3 sm:px-6">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="font-display cursor-pointer whitespace-nowrap shrink-0 text-2xl tracking-tight text-[#E91E63] transition-opacity duration-150 hover:opacity-85"
        >
          Eldo Cakes
        </button>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => {
            const active =
              currentPage === item.id ||
              (item.id === 'cakes' && currentPage === 'cake');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`cursor-pointer whitespace-nowrap shrink-0 border-b-2 py-1 text-sm font-medium transition-colors duration-150 ${
                  active
                    ? 'border-[#E91E63] text-[#E91E63]'
                    : 'border-transparent text-[#3E2723]/80 hover:border-[#E91E63]/40 hover:text-[#3E2723]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action (Order Bag) + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('cart')}
            className="btn-order-glow inline-flex cursor-pointer items-center gap-2 whitespace-nowrap shrink-0 rounded-full px-4 py-2 text-sm font-semibold"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span>Order Bag</span>
            <span className="inline-flex min-w-[22px] items-center justify-center rounded-full bg-[#FFD54F] px-1.5 py-0.5 text-xs font-bold text-[#3E2723] tabular-nums">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#3E2723]/15 text-[#3E2723] md:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          className="border-t border-[#3E2723]/10 bg-[#FFF8F0] px-4 py-3 md:hidden"
          aria-label="Mobile Navigation"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const active =
                currentPage === item.id ||
                (item.id === 'cakes' && currentPage === 'cake');
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`cursor-pointer rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                    active
                      ? 'bg-[#E91E63]/10 text-[#E91E63]'
                      : 'text-[#3E2723] hover:bg-[#3E2723]/5'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
