import { Award, Heart, Leaf } from 'lucide-react';
import type { PageRoute } from '../types';

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
}

const CO_OWNERS = [
  {
    name: 'Amos Kirui',
    role: 'Co-Owner · Executive Pastry Lead',
    bio: 'Leads sponge formulation, quality standards, and daily baking operations across Classic, Premium, and Deluxe tiers.',
    initials: 'AK',
    topBar: 'bg-gradient-to-r from-[#E91E63] via-[#FF7043] to-[#FFD54F]',
    cardBg: 'bg-gradient-to-br from-[#FFE4EE] via-[#FFF0F5] to-[#FFF8E0] border-[#E91E63]/35 shadow-[0_8px_22px_-5px_rgba(233,30,99,0.28)]',
    avatarBg: 'bg-gradient-to-br from-[#E91E63] to-[#FF7043] text-white shadow-[0_4px_14px_rgba(233,30,99,0.45)]',
    roleColor: 'text-[#AD1457]',
  },
  {
    name: 'Peter Cheruiyot',
    role: 'Co-Owner · Master Chocolatier',
    bio: 'Specializes in 70% Belgian ganache drips, roasted hazelnut pralines, and structural multi-tier wedding engineering.',
    initials: 'PC',
    topBar: 'bg-gradient-to-r from-[#7C4DFF] via-[#B388FF] to-[#64FFDA]',
    cardBg: 'bg-gradient-to-br from-[#EDE4FF] via-[#F5EEFF] to-[#E2FFF8] border-[#B388FF]/55 shadow-[0_8px_22px_-5px_rgba(124,77,255,0.28)]',
    avatarBg: 'bg-gradient-to-br from-[#7C4DFF] to-[#E91E63] text-white shadow-[0_4px_14px_rgba(124,77,255,0.45)]',
    roleColor: 'text-[#5E35B1]',
  },
  {
    name: 'Christine Chebet',
    role: 'Co-Owner · Tiered Design Director',
    bio: 'Crafts bespoke fondant themes, hand-piped buttercream florals, and 24k gold-leaf finishes for milestone celebrations.',
    initials: 'CC',
    topBar: 'bg-gradient-to-r from-[#FFB300] via-[#FFD54F] to-[#E91E63]',
    cardBg: 'bg-gradient-to-br from-[#FFF3C4] via-[#FFFBEB] to-[#FFE8F0] border-[#FFD54F]/75 shadow-[0_8px_22px_-5px_rgba(255,179,0,0.3)]',
    avatarBg: 'bg-gradient-to-br from-[#FFB300] to-[#FF7043] text-[#3E2723] shadow-[0_4px_14px_rgba(255,179,0,0.45)]',
    roleColor: 'text-[#7A5900]',
  },
  {
    name: 'Irene Jepkirui',
    role: 'Co-Owner · Fruit & Vegan Kitchen Lead',
    bio: 'Curates fresh Rift Valley mango, passionfruit, and berry compotes alongside 100% plant-based and eggless recipes.',
    initials: 'IJ',
    topBar: 'bg-gradient-to-r from-[#00BFA5] via-[#64FFDA] to-[#B388FF]',
    cardBg: 'bg-gradient-to-br from-[#D1FFF3] via-[#EAFFF9] to-[#F3EEFF] border-[#64FFDA]/75 shadow-[0_8px_22px_-5px_rgba(0,191,165,0.28)]',
    avatarBg: 'bg-gradient-to-br from-[#00BFA5] to-[#64FFDA] text-[#3E2723] shadow-[0_4px_14px_rgba(0,191,165,0.45)]',
    roleColor: 'text-[#00695C]',
  },
  {
    name: 'Purity Rotich',
    role: 'Co-Owner · Client Experience & Logistics',
    bio: 'Coordinates custom cake consultations, tasting boxes, and timely chilled deliveries across Eldoret and Uasin Gishu.',
    initials: 'PR',
    topBar: 'bg-gradient-to-r from-[#E64A19] via-[#E91E63] to-[#B388FF]',
    cardBg: 'bg-gradient-to-br from-[#FFE0D4] via-[#FFF2EC] to-[#FFF3C4] border-[#FF7043]/45 shadow-[0_8px_22px_-5px_rgba(255,112,67,0.3)]',
    avatarBg: 'bg-gradient-to-br from-[#E64A19] to-[#8E24AA] text-white shadow-[0_4px_14px_rgba(230,74,25,0.45)]',
    roleColor: 'text-[#BF360C]',
  },
];

const VALUES = [
  {
    icon: Leaf,
    title: 'Highland Farm Freshness',
    text: 'We partner directly with Uasin Gishu dairy farms for cultured butter and whipping cream, alongside local Eldoret berry and mango growers.',
  },
  {
    icon: Award,
    title: 'Three Honest Quality Tiers',
    text: 'Whether you need a joyful Classic birthday cake at KES 950 or a five-tier Deluxe wedding centerpiece, quality never drops—only complexity scales.',
  },
  {
    icon: Heart,
    title: 'Baked to Order, Never Frozen',
    text: 'Every sponge is mixed, baked, and frosted within 24 hours of your celebration so the crumb stays cloud-soft and flavorful.',
  },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="mx-auto max-w-6xl space-y-16 px-4 py-12 sm:px-6">
      {/* Story Split */}
      <section className="grid items-stretch gap-10 lg:grid-cols-12">
        <div className="flex flex-col justify-center space-y-5 lg:col-span-6">
          <p className="text-xs font-semibold tracking-wider text-[#E91E63] uppercase">
            Our Story · Est. 2018
          </p>
          <h1 className="font-display text-4xl text-[#3E2723] sm:text-5xl">
            Born in Eldoret, Baked for Milestones
          </h1>
          <p className="text-sm leading-relaxed text-[#6D4C41] sm:text-base">
            ELDO CAKES began as a collaborative dream among five passionate Eldoret bakers and entrepreneurs—Amos Kirui, Peter Cheruiyot, Christine Chebet, Irene Jepkirui, and Purity Rotich—united by one promise: celebration cakes should taste even better than they look.
          </p>
          <p className="text-sm leading-relaxed text-[#6D4C41] sm:text-base">
            Today our University of Eldoret patisserie kitchen serves students, families, campuses, and wedding venues across Uasin Gishu with real vanilla bean, Rift Valley passionfruit, roasted hazelnuts, and balanced sweetness.
          </p>
          <div>
            <button
              type="button"
              onClick={() => onNavigate('cakes')}
              className="btn-order-glow cursor-pointer rounded-full px-6 py-3 text-sm font-semibold"
            >
              Order Our Cakes
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="h-full overflow-hidden rounded-3xl border border-[#3E2723]/10 bg-white shadow-md">
            <img
              src="/src/assets/images/cake_royal_wedding_1796141443201.jpg"
              alt="Three-tier ivory wedding cake handcrafted at ELDO CAKES Eldoret"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="space-y-8">
        <div>
          <p className="text-xs font-semibold tracking-wider text-[#E91E63] uppercase">
            What Guides Our Kitchen
          </p>
          <h2 className="font-display mt-1 text-3xl text-[#3E2723]">Our Craft Principles</h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {VALUES.map((val) => {
            const Icon = val.icon;
            return (
              <div
                key={val.title}
                className="rounded-2xl border border-[#3E2723]/10 bg-white p-6 shadow-xs"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF0F5] text-[#E91E63]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-[#3E2723]">{val.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#6D4C41]">{val.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Co-Owners */}
      <section className="space-y-8">
        <div>
          <p className="text-xs font-semibold tracking-wider text-[#E91E63] uppercase">
            Meet the Co-Owners
          </p>
          <h2 className="font-display mt-1 text-3xl text-[#3E2723]">
            The Five Partners Behind ELDO CAKES
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CO_OWNERS.map((owner) => (
            <article
              key={owner.name}
              className={`overflow-hidden rounded-2xl border shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md ${owner.cardBg}`}
            >
              <div className={`h-2 w-full ${owner.topBar}`} />
              <div className="p-6">
                <div className="flex items-center gap-4">
                  <div
                    className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-lg font-bold shadow-xs ${owner.avatarBg}`}
                  >
                    {owner.initials}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#3E2723]">{owner.name}</h3>
                    <p className={`text-xs font-semibold ${owner.roleColor}`}>{owner.role}</p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#6D4C41]">{owner.bio}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
