import { Plus, Star } from 'lucide-react';
import { formatKes } from '../lib/api';
import type { Cake } from '../types';
import { CakeVisual } from './CakeVisual';

interface CakeCardProps {
  cake: Cake;
  onSelectCake: (cakeId: number) => void;
  onQuickAdd: (cake: Cake) => void;
}

export function CakeCard({ cake, onSelectCake, onQuickAdd }: CakeCardProps) {
  const defaultSize = cake.sizes[0];

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#3E2723]/10 bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <button
        type="button"
        onClick={() => onSelectCake(cake.id)}
        className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden text-left"
        aria-label={`View details for ${cake.name}`}
      >
        <CakeVisual
          imageUrl={cake.image_url}
          name={cake.name}
          flavor={cake.flavor}
          className="h-full w-full"
          zoomOnHover
        />
      </button>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          {/* Unboxed clean metadata with typographic separators */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-[#6D4C41]">
            <span>
              {cake.category_name} <span aria-hidden="true">·</span> {cake.tier_name}
            </span>
            <span className="inline-flex items-center gap-1 tabular-nums text-[#3E2723]">
              <Star className="h-3.5 w-3.5 fill-[#FFD54F] text-[#FFD54F]" aria-hidden="true" />
              {cake.avg_rating.toFixed(1)}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onSelectCake(cake.id)}
            className="mt-2 block cursor-pointer text-left text-base font-semibold leading-snug text-[#3E2723] transition-colors group-hover:text-[#E91E63]"
          >
            {cake.name}
          </button>

          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#6D4C41]">
            {cake.flavor}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#3E2723]/8 pt-4">
          <div className="min-w-0">
            <span className="block text-[11px] text-[#6D4C41]">
              {defaultSize ? `From ${defaultSize.size_label}` : 'Custom sizing'}
            </span>
            <span className="block text-base font-semibold text-[#3E2723] tabular-nums">
              {formatKes(cake.min_price)}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onQuickAdd(cake)}
            disabled={!defaultSize}
            className="btn-order-glow inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap shrink-0 rounded-xl px-3.5 py-2 text-xs font-semibold disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Add to Order</span>
          </button>
        </div>
      </div>
    </article>
  );
}
