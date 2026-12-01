import { Mail, MapPin, Phone } from 'lucide-react';
import type { PageRoute } from '../types';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="mt-20 border-t border-[#3E2723]/10 bg-[#FFF1EB]/70">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <span className="font-display block text-2xl text-[#E91E63]">
              Eldo Cakes
            </span>
            <p className="text-sm leading-relaxed text-[#6D4C41]">
              Handcrafted celebration cakes, cupcakes, and custom patisserie baked fresh every morning in Eldoret using Rift Valley dairy and berries.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-[#3E2723]">Explore</h3>
            <ul className="space-y-2 text-sm text-[#6D4C41]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="cursor-pointer transition-colors hover:text-[#E91E63]"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('cakes')}
                  className="cursor-pointer transition-colors hover:text-[#E91E63]"
                >
                  Cakes Gallery
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="cursor-pointer transition-colors hover:text-[#E91E63]"
                >
                  Our Story & Team
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="cursor-pointer transition-colors hover:text-[#E91E63]"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-[#3E2723]">Quality Tiers</h3>
            <ul className="space-y-2 text-sm text-[#6D4C41] tabular-nums">
              <li>Classic · KES 800 – 1,800</li>
              <li>Premium · KES 2,000 – 4,500</li>
              <li>Deluxe · KES 5,000 – 15,000</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-[#3E2723]">Bakery Kitchen</h3>
            <ul className="space-y-2.5 text-sm text-[#6D4C41]">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E91E63]" aria-hidden="true" />
                <span>University of Eldoret, Main Campus (Chepkoilel), Eldoret</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-[#E91E63]" aria-hidden="true" />
                <a
                  href="https://wa.me/254799474782"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tabular-nums transition-colors hover:text-[#E91E63]"
                >
                  +254 799 474 782 (WhatsApp)
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-[#E91E63]" aria-hidden="true" />
                <a
                  href="mailto:dramoskemboikirui@gmail.com"
                  className="break-all transition-colors hover:text-[#E91E63]"
                >
                  dramoskemboikirui@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[#3E2723]/10 pt-6 text-xs text-[#6D4C41] sm:flex-row">
          <p>© {new Date().getFullYear()} ELDO CAKES Patisserie. Crafted in Eldoret, Kenya.</p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => onNavigate('cart')}
              className="cursor-pointer transition-colors hover:text-[#E91E63]"
            >
              Order Bag
            </button>
            <button
              type="button"
              onClick={() => onNavigate('admin')}
              className="cursor-pointer transition-colors hover:text-[#E91E63]"
            >
              Admin Portal
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
