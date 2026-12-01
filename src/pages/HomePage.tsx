import { ArrowRight, Check, Sparkles, Star } from 'lucide-react';
import { CakeCard } from '../components/CakeCard';
import { formatKes } from '../lib/api';
import type { Cake, PageRoute, QualityTier } from '../types';

interface HomePageProps {
  featuredCakes: Cake[];
  tiers: QualityTier[];
  loading: boolean;
  onNavigate: (page: PageRoute) => void;
  onExploreTier: (tierName: string) => void;
  onSelectCake: (cakeId: number) => void;
  onQuickAdd: (cake: Cake) => void;
}

const TESTIMONIALS = [
  {
    name: 'Wanjiku Kamau',
    role: 'Birthday Celebration, Elgon View',
    quote:
      'The Raspberry Pink Velvet arrived chilled, vibrant, and balanced in sweetness. Every slice had real berry compote and delicate mascarpone.',
  },
  {
    name: 'Brian & Mercy Kiprop',
    role: 'Wedding Reception, Pioneer',
    quote:
      'Our three-tier Royal Peony cake looked straight out of a patisserie magazine and tasted just as extraordinary as it looked.',
  },
  {
    name: 'Faith Chebet',
    role: 'Corporate Anniversary, Eldoret CBD',
    quote:
      'Ordered 24 assorted cupcakes and a Belgian Dark Ganache cake on short notice—seamless delivery and warm service from start to finish.',
  },
];

const TIER_ACCENTS: Record<string, { bar: string; surface: string; note: string }> = {
  Classic: {
    bar: 'bg-[#FFD54F]',
    surface: 'bg-[#FFFDF5]',
    note: 'Everyday birthdays & family tea',
  },
  Premium: {
    bar: 'bg-[#B388FF]',
    surface: 'bg-[#FAF7FF]',
    note: 'Curated fillings & artisan piping',
  },
  Deluxe: {
    bar: 'bg-[#E91E63]',
    surface: 'bg-[#FFF6F9]',
    note: 'Multi-tier & bespoke fondant art',
  },
};

export function HomePage({
  featuredCakes,
  tiers,
  loading,
  onNavigate,
  onExploreTier,
  onSelectCake,
  onQuickAdd,
}: HomePageProps) {
  return (
    <div className="space-y-20">
      {/* Hero Banner */}
      <section className="relative overflow-hidden border-b border-[#3E2723]/8 bg-gradient-to-br from-[#FFF8F0] via-[#FFF0F5] to-[#F5EEFF]">
        <div className="mx-auto grid max-w-6xl items-stretch gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:py-16">
          <div className="flex flex-col justify-center space-y-6 lg:col-span-6">
            <p className="text-xs font-semibold tracking-wider text-[#E91E63] uppercase">
              Eldoret Artisan Patisserie
            </p>
            <h1 className="font-display text-4xl leading-[1.2] text-[#3E2723] sm:text-5xl">
              Handcrafted Cakes for Every Sweet Moment
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-[#6D4C41]">
              From budget-friendly Classic sponges to showstopping three-tier Deluxe wedding masterpieces, every cake is baked fresh to order with Rift Valley farm dairy, ripe berries, and Belgian cocoa.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('cakes')}
                className="btn-order-glow inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-full px-7 py-3.5 text-sm font-semibold"
              >
                <span>Order Now</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border border-[#3E2723]/20 bg-white/80 px-6 py-3.5 text-sm font-medium text-[#3E2723] transition-colors duration-150 hover:bg-white"
              >
                <span>Our Craft Story</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-3xl border border-[#3E2723]/10 bg-white shadow-lg">
              <img
                src="/src/assets/images/hero_eldo_bakery_1796141442072.jpg"
                alt="ELDO CAKES artisan display counter with raspberry berry cake, chocolate ganache cake, and pastel cupcakes"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover lg:aspect-[16/10]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Cakes Collection */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#E91E63] uppercase">
              Fresh from the Ovens
            </p>
            <h2 className="font-display mt-1 text-3xl text-[#3E2723] sm:text-4xl">
              Featured Signature Cakes
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('cakes')}
            className="inline-flex cursor-pointer items-center gap-1.5 self-start text-sm font-semibold text-[#E91E63] transition-colors hover:text-[#C2185B] sm:self-auto"
          >
            <span>View All 24 Cakes</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {loading ? (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((idx) => (
              <div
                key={idx}
                className="h-80 animate-pulse rounded-2xl border border-[#3E2723]/10 bg-white/70"
              />
            ))}
          </div>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredCakes.slice(0, 6).map((cake) => (
              <CakeCard
                key={cake.id}
                cake={cake}
                onSelectCake={onSelectCake}
                onQuickAdd={onQuickAdd}
              />
            ))}
          </div>
        )}
      </section>

      {/* Quality Tiers Overview */}
      <section className="bg-gradient-to-b from-[#FFF1EB]/60 to-[#FFF8F0] py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#E91E63] uppercase">
              Crafted for Every Budget
            </p>
            <h2 className="font-display mt-1 text-3xl text-[#3E2723] sm:text-4xl">
              Three Transparent Quality Tiers
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#6D4C41]">
              Choose the exact finish and complexity your celebration calls for, with honest pricing in Kenyan Shillings.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {tiers.map((tier) => {
              const style = TIER_ACCENTS[tier.name] ?? TIER_ACCENTS.Classic;
              return (
                <div
                  key={tier.id}
                  className={`flex flex-col justify-between overflow-hidden rounded-2xl border border-[#3E2723]/10 ${style.surface} shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md`}
                >
                  <div>
                    <div className={`h-2 w-full ${style.bar}`} />
                    <div className="p-6">
                      <span className="text-xs font-medium text-[#6D4C41]">
                        {style.note}
                      </span>
                      <h3 className="mt-1 text-xl font-bold text-[#3E2723]">
                        {tier.name} Tier
                      </h3>
                      <p className="mt-2 text-lg font-semibold text-[#E91E63] tabular-nums">
                        {formatKes(tier.min_price_hint)} – {formatKes(tier.max_price_hint)}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-[#6D4C41]">
                        {tier.description}
                      </p>
                      <ul className="mt-4 space-y-2 text-xs text-[#3E2723]">
                        <li className="flex items-center gap-2">
                          <Check className="h-3.5 w-3.5 text-[#E91E63]" aria-hidden="true" />
                          <span>Custom cake inscription included</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <Check className="h-3.5 w-3.5 text-[#E91E63]" aria-hidden="true" />
                          <span>Baked fresh within 24 hours of delivery</span>
                        </li>
                      </ul>
                    </div>
                  </div>

                  <div className="px-6 pb-6">
                    <button
                      type="button"
                      onClick={() => onExploreTier(tier.name)}
                      className="w-full cursor-pointer rounded-xl border border-[#3E2723]/15 bg-white px-4 py-2.5 text-sm font-medium text-[#3E2723] transition-colors hover:border-[#E91E63] hover:text-[#E91E63]"
                    >
                      Browse {tier.name} Cakes
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Customer Testimonials & Call to Action */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-[#E91E63] uppercase">
            Loved Across Uasin Gishu
          </p>
          <h2 className="font-display mt-1 text-3xl text-[#3E2723] sm:text-4xl">
            Sweet Words from Our Customers
          </h2>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <blockquote
              key={t.name}
              className="flex flex-col justify-between rounded-2xl border border-[#3E2723]/10 bg-white p-6 shadow-sm"
            >
              <div>
                <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className="h-4 w-4 fill-[#FFD54F] text-[#FFD54F]"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#3E2723]">
                  “{t.quote}”
                </p>
              </div>
              <footer className="mt-5 border-t border-[#3E2723]/8 pt-4">
                <p className="text-sm font-semibold text-[#3E2723]">{t.name}</p>
                <p className="text-xs text-[#6D4C41]">{t.role}</p>
              </footer>
            </blockquote>
          ))}
        </div>

        {/* Co-Owners Showcase */}
        <div className="mt-14 rounded-3xl border border-[#3E2723]/10 bg-white p-6 shadow-xs sm:p-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#E91E63] uppercase">
                Co-Owned With Pride
              </p>
              <h3 className="font-display mt-1 text-2xl text-[#3E2723]">
                Meet the Five Partners of ELDO CAKES
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="inline-flex cursor-pointer items-center gap-1.5 self-start text-xs font-semibold text-[#E91E63] hover:text-[#C2185B] sm:self-auto"
            >
              <span>Read Our Full Story</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-6 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
            {[
              {
                name: 'Amos Kirui',
                role: 'Executive Pastry Lead',
                initials: 'AK',
                card: 'border-[#E91E63]/35 bg-gradient-to-br from-[#FFE4EE] via-[#FFF0F5] to-[#FFF5D6] shadow-[0_6px_18px_-4px_rgba(233,30,99,0.28)]',
                avatar: 'bg-gradient-to-br from-[#E91E63] to-[#FF7043] text-white shadow-[0_4px_12px_rgba(233,30,99,0.45)]',
                roleText: 'text-[#AD1457]',
              },
              {
                name: 'Peter Cheruiyot',
                role: 'Master Chocolatier',
                initials: 'PC',
                card: 'border-[#B388FF]/55 bg-gradient-to-br from-[#EDE4FF] via-[#F5EEFF] to-[#E0FFF7] shadow-[0_6px_18px_-4px_rgba(124,77,255,0.28)]',
                avatar: 'bg-gradient-to-br from-[#7C4DFF] to-[#E91E63] text-white shadow-[0_4px_12px_rgba(124,77,255,0.45)]',
                roleText: 'text-[#5E35B1]',
              },
              {
                name: 'Christine Chebet',
                role: 'Tiered Design Director',
                initials: 'CC',
                card: 'border-[#FFD54F]/80 bg-gradient-to-br from-[#FFF3C4] via-[#FFFBE6] to-[#FFE4EE] shadow-[0_6px_18px_-4px_rgba(255,179,0,0.3)]',
                avatar: 'bg-gradient-to-br from-[#FFB300] to-[#FF7043] text-[#3E2723] shadow-[0_4px_12px_rgba(255,179,0,0.45)]',
                roleText: 'text-[#7A5900]',
              },
              {
                name: 'Irene Jepkirui',
                role: 'Fruit & Vegan Lead',
                initials: 'IJ',
                card: 'border-[#64FFDA]/80 bg-gradient-to-br from-[#D1FFF3] via-[#EAFFF9] to-[#F3EEFF] shadow-[0_6px_18px_-4px_rgba(0,191,165,0.28)]',
                avatar: 'bg-gradient-to-br from-[#00BFA5] to-[#64FFDA] text-[#3E2723] shadow-[0_4px_12px_rgba(0,191,165,0.45)]',
                roleText: 'text-[#00695C]',
              },
              {
                name: 'Purity Rotich',
                role: 'Client Experience',
                initials: 'PR',
                card: 'border-[#FF7043]/45 bg-gradient-to-br from-[#FFE0D4] via-[#FFF2EC] to-[#FFF3C4] shadow-[0_6px_18px_-4px_rgba(255,112,67,0.3)]',
                avatar: 'bg-gradient-to-br from-[#E64A19] to-[#8E24AA] text-white shadow-[0_4px_12px_rgba(230,74,25,0.45)]',
                roleText: 'text-[#BF360C]',
              },
            ].map((owner) => (
              <button
                key={owner.name}
                type="button"
                onClick={() => onNavigate('about')}
                className={`flex cursor-pointer items-center gap-3 rounded-2xl border p-3.5 text-left transition-transform duration-150 hover:-translate-y-0.5 ${owner.card}`}
              >
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xs font-bold ${owner.avatar}`}
                >
                  {owner.initials}
                </span>
                <div className="min-w-0">
                  <span className="block truncate text-sm font-bold text-[#3E2723]">
                    {owner.name}
                  </span>
                  <span className={`block truncate text-[11px] font-semibold ${owner.roleText}`}>
                    {owner.role}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Final Call to Action Banner */}
        <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-3xl bg-gradient-to-r from-[#E91E63] via-[#D81B60] to-[#B388FF] p-8 text-white shadow-lg sm:flex-row sm:items-center sm:p-10">
          <div className="max-w-xl space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#FFD54F] uppercase">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>Bespoke Celebrations</span>
            </div>
            <h2 className="font-display text-3xl text-white">
              Planning a Wedding, Birthday, or Custom Theme?
            </h2>
            <p className="text-sm text-white/90">
              Reserve your delivery date online or message our bakers for custom multi-tier designs and tasting boxes.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('cakes')}
              className="btn-order-glow cursor-pointer whitespace-nowrap rounded-full px-6 py-3 text-sm font-semibold"
            >
              Order a Cake Now
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="cursor-pointer whitespace-nowrap rounded-full border border-white/40 bg-white/15 px-6 py-3 text-sm font-medium text-white backdrop-blur-xs transition-colors hover:bg-white/25"
            >
              Contact Bakers
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
