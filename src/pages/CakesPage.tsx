import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CakeCard } from '../components/CakeCard';
import { api } from '../lib/api';
import type { Cake, Category, QualityTier } from '../types';

interface CakesPageProps {
  categories: Category[];
  tiers: QualityTier[];
  initialTier?: string;
  initialCategory?: string;
  onSelectCake: (cakeId: number) => void;
  onQuickAdd: (cake: Cake) => void;
}

export function CakesPage({
  categories,
  tiers,
  initialTier = 'all',
  initialCategory = 'all',
  onSelectCake,
  onQuickAdd,
}: CakesPageProps) {
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedTier, setSelectedTier] = useState(initialTier);
  const [search, setSearch] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sort, setSort] = useState('featured');

  const [cakes, setCakes] = useState<Cake[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setSelectedTier(initialTier);
  }, [initialTier]);

  useEffect(() => {
    setSelectedCategory(initialCategory);
  }, [initialCategory]);

  useEffect(() => {
    let active = true;
    const timer = window.setTimeout(async () => {
      setLoading(true);
      setError(null);
      try {
        const result = await api.getCakes({
          category: selectedCategory,
          tier: selectedTier,
          min: minPrice,
          max: maxPrice,
          search,
          sort,
        });
        if (active) {
          setCakes(result);
        }
      } catch (err) {
        if (active) {
          setError(err instanceof Error ? err.message : 'Unable to load cakes.');
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }, 150);

    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [selectedCategory, selectedTier, minPrice, maxPrice, search, sort]);

  const hasFilters =
    selectedCategory !== 'all' ||
    selectedTier !== 'all' ||
    search.trim() !== '' ||
    minPrice !== '' ||
    maxPrice !== '' ||
    sort !== 'featured';

  const resetFilters = () => {
    setSelectedCategory('all');
    setSelectedTier('all');
    setSearch('');
    setMinPrice('');
    setMaxPrice('');
    setSort('featured');
  };

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-10 sm:px-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#3E2723]/10 pb-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold tracking-wider text-[#E91E63] uppercase">
            Made Fresh Daily
          </p>
          <h1 className="font-display mt-1 text-3xl text-[#3E2723] sm:text-4xl">
            Our Cakes Gallery
          </h1>
          <p className="mt-2 text-sm text-[#6D4C41]">
            Explore celebration cakes across 8 specialty categories and 3 quality tiers.
          </p>
        </div>

        <p className="text-sm font-medium text-[#6D4C41] tabular-nums">
          {loading ? 'Loading menu...' : `${cakes.length} cake${cakes.length === 1 ? '' : 's'} shown`}
        </p>
      </div>

      {/* Filter & Search Panel */}
      <section
        aria-label="Filter and sort cakes"
        className="space-y-5 rounded-2xl border border-[#3E2723]/10 bg-white p-5 shadow-xs"
      >
        {/* Top Row: Search, Price Range, Sort */}
        <div className="grid gap-4 md:grid-cols-12">
          <div className="relative md:col-span-5">
            <label htmlFor="cake-search" className="sr-only">
              Search cakes by name or flavor
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6D4C41]"
              aria-hidden="true"
            />
            <input
              id="cake-search"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search cakes, flavors, or themes..."
              className="w-full rounded-xl border border-[#3E2723]/15 bg-[#FFF8F0]/60 py-2.5 pr-4 pl-10 text-sm text-[#3E2723] placeholder:text-[#6D4C41]/60 focus:border-[#E91E63] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3 md:col-span-4">
            <div>
              <label htmlFor="min-price" className="sr-only">
                Minimum price KES
              </label>
              <input
                id="min-price"
                type="number"
                min={0}
                step={100}
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                placeholder="Min KES"
                className="w-full rounded-xl border border-[#3E2723]/15 bg-[#FFF8F0]/60 px-3.5 py-2.5 text-sm text-[#3E2723] tabular-nums placeholder:text-[#6D4C41]/60 focus:border-[#E91E63] focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="max-price" className="sr-only">
                Maximum price KES
              </label>
              <input
                id="max-price"
                type="number"
                min={0}
                step={100}
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                placeholder="Max KES"
                className="w-full rounded-xl border border-[#3E2723]/15 bg-[#FFF8F0]/60 px-3.5 py-2.5 text-sm text-[#3E2723] tabular-nums placeholder:text-[#6D4C41]/60 focus:border-[#E91E63] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="md:col-span-3">
            <label htmlFor="sort-cakes" className="sr-only">
              Sort cakes
            </label>
            <div className="relative">
              <SlidersHorizontal
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6D4C41]"
                aria-hidden="true"
              />
              <select
                id="sort-cakes"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="w-full cursor-pointer rounded-xl border border-[#3E2723]/15 bg-[#FFF8F0]/60 py-2.5 pr-4 pl-10 text-sm text-[#3E2723] focus:border-[#E91E63] focus:bg-white focus:outline-none"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
                <option value="newest">Newest Additions</option>
              </select>
            </div>
          </div>
        </div>

        {/* Category interactive filter tabs */}
        <div className="space-y-2">
          <span className="block text-xs font-semibold text-[#6D4C41]">Category</span>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`cursor-pointer whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-[#E91E63] text-white'
                  : 'bg-[#FFF8F0] text-[#3E2723] hover:bg-[#FFF0F5]'
              }`}
            >
              All Categories
            </button>
            {categories.map((cat) => {
              const active = selectedCategory.toLowerCase() === cat.name.toLowerCase();
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.name)}
                  className={`cursor-pointer whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? 'bg-[#E91E63] text-white'
                      : 'bg-[#FFF8F0] text-[#3E2723] hover:bg-[#FFF0F5]'
                  }`}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Quality Tier segmented filter + clear button */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#3E2723]/8 pt-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-xs font-semibold text-[#6D4C41]">Quality Tier:</span>
            <button
              type="button"
              onClick={() => setSelectedTier('all')}
              className={`cursor-pointer whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                selectedTier === 'all'
                  ? 'bg-[#3E2723] text-white'
                  : 'bg-[#FFF8F0] text-[#3E2723] hover:bg-[#3E2723]/10'
              }`}
            >
              All Tiers
            </button>
            {tiers.map((tier) => {
              const active = selectedTier.toLowerCase() === tier.name.toLowerCase();
              return (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => setSelectedTier(tier.name)}
                  className={`cursor-pointer whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? 'bg-[#3E2723] text-white'
                      : 'bg-[#FFF8F0] text-[#3E2723] hover:bg-[#3E2723]/10'
                  }`}
                >
                  {tier.name}
                </button>
              );
            })}
          </div>

          {hasFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-[#E91E63] hover:underline"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset Filters</span>
            </button>
          )}
        </div>
      </section>

      {/* Error State */}
      {error && (
        <div className="rounded-2xl border border-[#E91E63]/30 bg-[#FFF0F5] p-5 text-sm text-[#3E2723]">
          {error}
        </div>
      )}

      {/* Results Grid */}
      {loading ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((idx) => (
            <div
              key={idx}
              className="h-80 animate-pulse rounded-2xl border border-[#3E2723]/10 bg-white/70"
            />
          ))}
        </div>
      ) : cakes.length === 0 ? (
        <div className="rounded-2xl border border-[#3E2723]/10 bg-white p-12 text-center">
          <h2 className="font-display text-2xl text-[#3E2723]">No matching cakes found</h2>
          <p className="mt-2 text-sm text-[#6D4C41]">
            Try clearing one of your filters or broadening your KES price range.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 cursor-pointer rounded-full bg-[#E91E63] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#C2185B]"
          >
            Show All Cakes
          </button>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cakes.map((cake) => (
            <CakeCard
              key={cake.id}
              cake={cake}
              onSelectCake={onSelectCake}
              onQuickAdd={onQuickAdd}
            />
          ))}
        </div>
      )}
    </div>
  );
}
