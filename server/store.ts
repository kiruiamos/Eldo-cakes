import fs from 'node:fs';
import path from 'node:path';
import type {
  Cake,
  CakeSize,
  CakeWithDetails,
  Category,
  ContactMessage,
  Customer,
  Order,
  OrderStatus,
  QualityTier,
  Review,
  StoreData,
} from './types.ts';

const DATA_DIR = path.resolve(process.cwd(), 'data');
const STORE_PATH = path.join(DATA_DIR, 'eldo_cakes_store.json');

function createInitialSeed(): StoreData {
  const now = new Date('2026-11-20T09:00:00.000Z').toISOString();

  const categories: Category[] = [
    {
      id: 1,
      name: 'Birthday',
      description: 'Joyful tiered sponges, confetti layers, and berry frostings for every age.',
    },
    {
      id: 2,
      name: 'Wedding',
      description: 'Elegant multi-tier centrepieces adorned with buttercream pleats and florals.',
    },
    {
      id: 3,
      name: 'Anniversary',
      description: 'Romantic heart and gold-leaf creations crafted for milestone years.',
    },
    {
      id: 4,
      name: 'Cupcakes',
      description: 'Curated gift boxes of hand-piped buttercream cupcakes in vibrant flavors.',
    },
    {
      id: 5,
      name: 'Chocolate',
      description: 'Deep Belgian cocoa sponges, mirror ganache drips, and roasted nut pralines.',
    },
    {
      id: 6,
      name: 'Fruit Cakes',
      description: 'Sun-ripened Rift Valley mangoes, passionfruit, berries, and spiced citrus.',
    },
    {
      id: 7,
      name: 'Custom/Theme Cakes',
      description: 'Sculpted buttercream and fondant cakes tailored to your celebration theme.',
    },
    {
      id: 8,
      name: 'Vegan/Eggless',
      description: '100% plant-based and eggless sponges whipped with coconut and almond cream.',
    },
  ];

  const quality_tiers: QualityTier[] = [
    {
      id: 1,
      name: 'Classic',
      description: 'Simple, affordable everyday celebration cakes crafted with fresh farm dairy and pure vanilla.',
      min_price_hint: 800,
      max_price_hint: 1800,
    },
    {
      id: 2,
      name: 'Premium',
      description: 'Richer layered flavors, artisan buttercream piping, berry compotes, and luxury fillings.',
      min_price_hint: 2000,
      max_price_hint: 4500,
    },
    {
      id: 3,
      name: 'Deluxe',
      description: 'Multi-tier showstoppers, custom fondant sculpting, gold leaf, and imported couverture.',
      min_price_hint: 5000,
      max_price_hint: 15000,
    },
  ];

  const cakes: Cake[] = [
    {
      id: 1,
      name: 'Raspberry Pink Velvet',
      description: 'Tender pink-tinted buttermilk sponge layered with whipped mascarpone frosting, tart Eldoret raspberry compote, and edible rose petals.',
      category_id: 1,
      tier_id: 2,
      flavor: 'Raspberry & Mascarpone',
      image_url: '/src/assets/images/cake_raspberry_velvet_1796141442252.jpg',
      is_featured: true,
      is_available: true,
      created_at: now,
    },
    {
      id: 2,
      name: 'Royal Peony Wedding Tier',
      description: 'Three-tier ivory Swiss meringue buttercream and silky fondant centrepiece finished with blush sugar peonies and 24k edible gold leaf.',
      category_id: 2,
      tier_id: 3,
      flavor: 'Madagascar Vanilla & Lemon Curd',
      image_url: '/src/assets/images/cake_royal_wedding_1796141443201.jpg',
      is_featured: true,
      is_available: true,
      created_at: now,
    },
    {
      id: 3,
      name: 'Belgian Dark Ganache Drip',
      description: 'Four deep cocoa layers filled with hazelnut praline mousse, coated in glossy 70% Belgian dark chocolate mirror glaze and hand-carved curls.',
      category_id: 5,
      tier_id: 2,
      flavor: '70% Dark Chocolate & Hazelnut',
      image_url: '/src/assets/images/cake_belgian_chocolate_1796141444383.jpg',
      is_featured: true,
      is_available: true,
      created_at: now,
    },
    {
      id: 4,
      name: 'Tropical Mango Passionfruit',
      description: 'Light golden sponge soaked in fresh passionfruit syrup, layered with whipped chantilly and crowned with ripe Kenyan mango fans and blueberries.',
      category_id: 6,
      tier_id: 2,
      flavor: 'Mango, Passionfruit & Cream',
      image_url: '/src/assets/images/cake_mango_passion_fruit_1796141443641.jpg',
      is_featured: true,
      is_available: true,
      created_at: now,
    },
    {
      id: 5,
      name: 'Eldo Artisan Cupcake Box',
      description: 'Gift box of 12 moist vanilla and lemon cupcakes crowned with raspberry, lavender, sunny lemon, and pistachio mint buttercream rosettes.',
      category_id: 4,
      tier_id: 2,
      flavor: 'Assorted Berry, Lavender & Citrus',
      image_url: '/src/assets/images/cake_artisan_cupcakes_1796141444643.jpg',
      is_featured: true,
      is_available: true,
      created_at: now,
    },
    {
      id: 6,
      name: 'Classic Vanilla Sprinkle',
      description: 'Fluffy farm-butter vanilla sponge frosted in cheerful pastel buttercream with rainbow confetti sprinkles—ideal for kids and office birthdays.',
      category_id: 1,
      tier_id: 1,
      flavor: 'Pure Vanilla Bean',
      image_url: 'svg:birthday-sprinkle',
      is_featured: false,
      is_available: true,
      created_at: now,
    },
    {
      id: 7,
      name: 'Golden Safari Custom Tier',
      description: 'Hand-sculpted two-tier fondant celebration cake featuring acacia silhouettes, golden savanna sunset tones, and custom milestone topper.',
      category_id: 7,
      tier_id: 3,
      flavor: 'Salted Caramel & Vanilla',
      image_url: 'svg:custom-safari',
      is_featured: true,
      is_available: true,
      created_at: now,
    },
    {
      id: 8,
      name: 'Strawberry Whisper Classic',
      description: 'Light sponge kissed with local strawberry jam and swirled with pale pink cream frosting for effortless tea-time celebrations.',
      category_id: 1,
      tier_id: 1,
      flavor: 'Fresh Strawberry & Cream',
      image_url: 'svg:berry-classic',
      is_featured: false,
      is_available: true,
      created_at: now,
    },
    {
      id: 9,
      name: 'Rift Valley Lavender Honey',
      description: 'Delicate floral sponge infused with wildflower honey and culinary lavender, finished in soft violet buttercream and white chocolate shards.',
      category_id: 3,
      tier_id: 2,
      flavor: 'Lavender Honey & Lemon',
      image_url: 'svg:lavender-anniversary',
      is_featured: false,
      is_available: true,
      created_at: now,
    },
    {
      id: 10,
      name: 'Crimson Red Velvet Crown',
      description: 'Velvety cocoa-crimson sponge paired with tangy cream cheese icing, pistachio dust, and ruby glaze for unforgettable anniversaries.',
      category_id: 3,
      tier_id: 2,
      flavor: 'Red Velvet & Cream Cheese',
      image_url: 'svg:red-velvet',
      is_featured: false,
      is_available: true,
      created_at: now,
    },
    {
      id: 11,
      name: 'Champagne Rose Grandeur',
      description: 'Three-tier blush and pearl celebration tower filled with white chocolate raspberry mousse and hand-piped pearl borders.',
      category_id: 3,
      tier_id: 3,
      flavor: 'White Chocolate & Raspberry',
      image_url: 'svg:champagne-tier',
      is_featured: false,
      is_available: true,
      created_at: now,
    },
    {
      id: 12,
      name: 'Midnight Fudge Classic',
      description: 'Honest, fudgy chocolate sponge layered with smooth cocoa buttercream—a timeless, budget-friendly chocolate lover staple.',
      category_id: 5,
      tier_id: 1,
      flavor: 'Rich Cocoa Fudge',
      image_url: 'svg:chocolate-classic',
      is_featured: false,
      is_available: true,
      created_at: now,
    },
    {
      id: 13,
      name: 'Triple Valrhona Opera Deluxe',
      description: 'Almond joconde sponge brushed with Kenyan AA espresso syrup, layered with dark chocolate ganache and coffee buttercream.',
      category_id: 5,
      tier_id: 3,
      flavor: 'Espresso & Dark Chocolate',
      image_url: 'svg:opera-deluxe',
      is_featured: false,
      is_available: true,
      created_at: now,
    },
    {
      id: 14,
      name: 'Citrus Lemon Poppy Box (6pc)',
      description: 'Half-dozen zesty lemon-poppyseed cupcakes topped with sunny yellow cream cheese swirls and candied citrus zest.',
      category_id: 4,
      tier_id: 1,
      flavor: 'Zesty Lemon & Poppyseed',
      image_url: 'svg:cupcakes-sunny',
      is_featured: false,
      is_available: true,
      created_at: now,
    },
    {
      id: 15,
      name: 'Bridal Bouquet Cupcake Tower',
      description: '24 luxury floral-piped cupcakes arranged as an edible bouquet in raspberry, ivory, and sage buttercream for showers and weddings.',
      category_id: 4,
      tier_id: 3,
      flavor: 'Rosewater, Vanilla & Berry',
      image_url: 'svg:cupcakes-deluxe',
      is_featured: false,
      is_available: true,
      created_at: now,
    },
    {
      id: 16,
      name: 'Highland Spiced Carrot',
      description: 'Classic moist carrot-walnut loaf cake gently spiced with cinnamon and nutmeg, topped with smooth cream cheese glaze.',
      category_id: 6,
      tier_id: 1,
      flavor: 'Spiced Carrot & Walnut',
      image_url: 'svg:fruit-carrot',
      is_featured: false,
      is_available: true,
      created_at: now,
    },
    {
      id: 17,
      name: 'Orchard Berry Crown Deluxe',
      description: 'Two-tier almond sponge overflowing with glazed strawberries, blackberries, figs, and mascarpone chantilly ribbons.',
      category_id: 6,
      tier_id: 3,
      flavor: 'Almond & Mixed Berry',
      image_url: 'svg:berry-deluxe',
      is_featured: false,
      is_available: true,
      created_at: now,
    },
    {
      id: 18,
      name: 'Intimate Garden Wedding',
      description: 'Single-tier minimalist rustic buttercream wedding cake accented with fresh rosemary sprigs, white roses, and lemon curd filling.',
      category_id: 2,
      tier_id: 2,
      flavor: 'Lemon & Elderflower',
      image_url: 'svg:wedding-garden',
      is_featured: false,
      is_available: true,
      created_at: now,
    },
    {
      id: 19,
      name: 'Pearl & Lace Wedding Castle',
      description: 'Four-tier grand reception centerpiece wrapped in satin fondant lacework, sugar orchids, and decadent fruitcake & chocolate tiers.',
      category_id: 2,
      tier_id: 3,
      flavor: 'Fruitcake, Mocha & Vanilla',
      image_url: 'svg:wedding-grand',
      is_featured: false,
      is_available: true,
      created_at: now,
    },
    {
      id: 20,
      name: 'Pastel Unicorn Dream',
      description: 'Whimsical pastel rainbow sponge encased in lavender-pink buttercream swirls with a golden horn and hand-piped mane.',
      category_id: 7,
      tier_id: 2,
      flavor: 'Strawberry Milkshake',
      image_url: 'svg:custom-unicorn',
      is_featured: false,
      is_available: true,
      created_at: now,
    },
    {
      id: 21,
      name: 'Galaxy Drip & Macaron Theme',
      description: 'Deep violet and midnight mirror-glazed custom cake topped with hand-painted macarons, sugar crystals, and metallic gold spheres.',
      category_id: 7,
      tier_id: 3,
      flavor: 'Cookies & Dark Berry',
      image_url: 'svg:custom-galaxy',
      is_featured: false,
      is_available: true,
      created_at: now,
    },
    {
      id: 22,
      name: 'Eggless Vanilla Coconut Classic',
      description: 'Moist 100% eggless coconut-milk sponge frosted in airy plant-based vanilla whip—light, inclusive, and comforting.',
      category_id: 8,
      tier_id: 1,
      flavor: 'Coconut & Vanilla',
      image_url: 'svg:vegan-coconut',
      is_featured: false,
      is_available: true,
      created_at: now,
    },
    {
      id: 23,
      name: 'Vegan Matcha & Mint Blossom',
      description: 'Organic ceremonial matcha and almond flour sponge layered with cool mint-avocado cacao cream and fresh pistachios.',
      category_id: 8,
      tier_id: 2,
      flavor: 'Matcha, Mint & Pistachio',
      image_url: 'svg:vegan-matcha',
      is_featured: false,
      is_available: true,
      created_at: now,
    },
    {
      id: 24,
      name: 'Vegan Belgian Berry Royale',
      description: 'Two-tier plant-based dark chocolate and raspberry ganache showstopper crafted with oat cream and organic agave.',
      category_id: 8,
      tier_id: 3,
      flavor: 'Vegan Dark Cocoa & Raspberry',
      image_url: 'svg:vegan-deluxe',
      is_featured: false,
      is_available: true,
      created_at: now,
    },
  ];

  const rawSizes: Array<[number, string, number]> = [
    [1, '1kg', 2400], [1, '2kg', 3800], [1, '3kg', 4500],
    [2, '3kg (2-Tier)', 7500], [2, '5kg (3-Tier)', 11500], [2, '7kg (Grand)', 14800],
    [3, '1kg', 2500], [3, '2kg', 3900], [3, '3kg', 4500],
    [4, '1kg', 2200], [4, '2kg', 3400], [4, '3kg', 4300],
    [5, 'Box of 12', 2200], [5, 'Box of 24', 4100],
    [6, '0.5kg', 950], [6, '1kg', 1450], [6, '1.5kg', 1800],
    [7, '2.5kg (2-Tier)', 6200], [7, '4kg (2-Tier)', 9400],
    [8, '0.5kg', 900], [8, '1kg', 1400], [8, '1.5kg', 1750],
    [9, '1kg', 2300], [9, '2kg', 3700],
    [10, '1kg', 2400], [10, '2kg', 3900],
    [11, '3kg (2-Tier)', 6800], [11, '4.5kg (3-Tier)', 10500],
    [12, '0.5kg', 950], [12, '1kg', 1500], [12, '1.5kg', 1800],
    [13, '2kg', 5200], [13, '3kg', 7400],
    [14, 'Box of 6', 850], [14, 'Box of 12', 1650],
    [15, 'Tower of 24', 5200], [15, 'Tower of 48', 9600],
    [16, '0.5kg', 950], [16, '1kg', 1550],
    [17, '2kg', 5400], [17, '3.5kg', 8200],
    [18, '1.5kg', 2800], [18, '2.5kg', 4200],
    [19, '5kg (3-Tier)', 11000], [19, '8kg (4-Tier)', 15000],
    [20, '1.5kg', 2900], [20, '2.5kg', 4400],
    [21, '2.5kg', 5800], [21, '4kg', 8900],
    [22, '0.5kg', 950], [22, '1kg', 1600],
    [23, '1kg', 2600], [23, '2kg', 4200],
    [24, '2kg', 5500], [24, '3.5kg', 8600],
  ];

  const cake_sizes: CakeSize[] = rawSizes.map(([cake_id, size_label, price], idx) => ({
    id: idx + 1,
    cake_id,
    size_label,
    price,
  }));

  const reviews: Review[] = [
    {
      id: 1,
      cake_id: 1,
      reviewer_name: 'Wanjiku Kamau',
      rating: 5,
      comment: "Ordered the 2kg Raspberry Pink Velvet for my sister's 30th in Elgon View. Fresh berries, balanced sweetness, and arrived right on time!",
      created_at: '2026-11-22T14:20:00.000Z',
    },
    {
      id: 2,
      cake_id: 2,
      reviewer_name: 'Brian & Mercy Kiprop',
      rating: 5,
      comment: 'Our 3-tier Royal Peony cake stole the reception. Every guest asked who baked it in Eldoret.',
      created_at: '2026-11-24T11:05:00.000Z',
    },
    {
      id: 3,
      cake_id: 3,
      reviewer_name: 'David Ochieng',
      rating: 5,
      comment: 'Rich dark ganache without being cloying. The roasted hazelnuts make it unforgettable.',
      created_at: '2026-11-25T16:40:00.000Z',
    },
    {
      id: 4,
      cake_id: 4,
      reviewer_name: 'Faith Chebet',
      rating: 5,
      comment: 'Bright tropical mango and passionfruit flavor—everyone finished their slice in minutes.',
      created_at: '2026-11-26T12:15:00.000Z',
    },
    {
      id: 5,
      cake_id: 5,
      reviewer_name: 'Amina Hassan',
      rating: 4,
      comment: 'Beautiful presentation box! The lavender and lemon cupcakes were my favorite.',
      created_at: '2026-11-27T09:50:00.000Z',
    },
  ];

  const customers: Customer[] = [
    {
      id: 1,
      full_name: 'Grace Mutai',
      phone: '+254 712 345 678',
      email: 'grace.mutai@example.com',
      created_at: '2026-11-28T08:30:00.000Z',
    },
    {
      id: 2,
      full_name: 'Kevin Kosgei',
      phone: '+254 722 890 123',
      email: 'kevin.kosgei@example.com',
      created_at: '2026-11-29T10:15:00.000Z',
    },
  ];

  const orders: Order[] = [
    {
      id: 1001,
      customer_id: 1,
      customer_name: 'Grace Mutai',
      customer_phone: '+254 712 345 678',
      customer_email: 'grace.mutai@example.com',
      delivery_address: 'Elgon View Estate, Plot 14, Eldoret',
      delivery_date: '2026-12-03',
      cake_message: 'Happy Birthday Joy!',
      total_amount: 3800,
      status: 'Baking',
      created_at: '2026-11-28T08:30:00.000Z',
      items: [
        {
          id: 1,
          order_id: 1001,
          cake_id: 1,
          size_id: 2,
          cake_name: 'Raspberry Pink Velvet',
          size_label: '2kg',
          quantity: 1,
          unit_price: 3800,
        },
      ],
    },
    {
      id: 1002,
      customer_id: 2,
      customer_name: 'Kevin Kosgei',
      customer_phone: '+254 722 890 123',
      customer_email: 'kevin.kosgei@example.com',
      delivery_address: 'Uganda Road, Kiptagich House 3rd Flr, Eldoret',
      delivery_date: '2026-12-05',
      cake_message: 'Congratulations Team!',
      total_amount: 4700,
      status: 'Confirmed',
      created_at: '2026-11-29T10:15:00.000Z',
      items: [
        {
          id: 2,
          order_id: 1002,
          cake_id: 3,
          size_id: 7,
          cake_name: 'Belgian Dark Ganache Drip',
          size_label: '1kg',
          quantity: 1,
          unit_price: 2500,
        },
        {
          id: 3,
          order_id: 1002,
          cake_id: 5,
          size_id: 13,
          cake_name: 'Eldo Artisan Cupcake Box',
          size_label: 'Box of 12',
          quantity: 1,
          unit_price: 2200,
        },
      ],
    },
  ];

  const messages: ContactMessage[] = [
    {
      id: 1,
      name: 'Sharon Bett',
      email: 'sharon.bett@example.com',
      subject: 'Custom 3-Tier Wedding Tasting Inquiry',
      message: 'Hello ELDO CAKES team! Could we book a tasting session next Saturday for a January wedding at Noble Hotel?',
      created_at: '2026-11-30T07:45:00.000Z',
    },
  ];

  return {
    categories,
    quality_tiers,
    cakes,
    cake_sizes,
    customers,
    orders,
    reviews,
    messages,
    admin: null,
    counters: {
      cake: 24,
      size: cake_sizes.length,
      customer: 2,
      order: 1002,
      order_item: 3,
      review: 5,
      message: 1,
    },
  };
}

class StoreManager {
  private data: StoreData;

  constructor() {
    this.data = this.load();
  }

  private load(): StoreData {
    try {
      if (fs.existsSync(STORE_PATH)) {
        const raw = fs.readFileSync(STORE_PATH, 'utf8');
        const parsed = JSON.parse(raw) as StoreData;
        if (parsed && Array.isArray(parsed.cakes) && Array.isArray(parsed.categories)) {
          return parsed;
        }
      }
    } catch (error) {
      console.error('Failed to read store file, initializing fresh seed:', error);
    }
    const seed = createInitialSeed();
    this.persistData(seed);
    return seed;
  }

  private persistData(target: StoreData): void {
    try {
      if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
      }
      const tempPath = `${STORE_PATH}.tmp`;
      fs.writeFileSync(tempPath, JSON.stringify(target, null, 2), 'utf8');
      fs.renameSync(tempPath, STORE_PATH);
    } catch (error) {
      console.error('Could not persist store to disk (continuing in-memory):', error);
    }
  }

  private save(): void {
    this.persistData(this.data);
  }

  getCategories(): Category[] {
    return this.data.categories;
  }

  getTiers(): QualityTier[] {
    return this.data.quality_tiers;
  }

  private enrichCake(cake: Cake): CakeWithDetails {
    const category = this.data.categories.find((c) => c.id === cake.category_id);
    const tier = this.data.quality_tiers.find((t) => t.id === cake.tier_id);
    const sizes = this.data.cake_sizes
      .filter((s) => s.cake_id === cake.id)
      .sort((a, b) => a.price - b.price);
    const reviews = this.data.reviews.filter((r) => r.cake_id === cake.id);
    const minPrice = sizes.length > 0 ? sizes[0].price : 0;
    const maxPrice = sizes.length > 0 ? sizes[sizes.length - 1].price : 0;
    const avgRating =
      reviews.length > 0
        ? Number((reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1))
        : 5.0;

    return {
      ...cake,
      category_name: category ? category.name : 'Celebration',
      tier_name: tier ? tier.name : 'Classic',
      sizes,
      min_price: minPrice,
      max_price: maxPrice,
      avg_rating: avgRating,
      review_count: reviews.length,
    };
  }

  queryCakes(filters: {
    category?: string;
    tier?: string;
    min?: number;
    max?: number;
    search?: string;
    sort?: string;
    featured?: boolean;
    includeUnavailable?: boolean;
  }): CakeWithDetails[] {
    let list = this.data.cakes
      .filter((c) => (filters.includeUnavailable ? true : c.is_available))
      .map((c) => this.enrichCake(c));

    if (filters.featured) {
      list = list.filter((c) => c.is_featured);
    }

    if (filters.category && filters.category !== 'all') {
      const catFilter = filters.category.toLowerCase();
      list = list.filter(
        (c) =>
          String(c.category_id) === catFilter ||
          c.category_name.toLowerCase() === catFilter,
      );
    }

    if (filters.tier && filters.tier !== 'all') {
      const tierFilter = filters.tier.toLowerCase();
      list = list.filter(
        (c) =>
          String(c.tier_id) === tierFilter || c.tier_name.toLowerCase() === tierFilter,
      );
    }

    if (typeof filters.min === 'number' && !Number.isNaN(filters.min)) {
      list = list.filter((c) => c.max_price >= filters.min!);
    }

    if (typeof filters.max === 'number' && !Number.isNaN(filters.max)) {
      list = list.filter((c) => c.min_price <= filters.max!);
    }

    if (filters.search && filters.search.trim()) {
      const q = filters.search.trim().toLowerCase();
      list = list.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q) ||
          c.flavor.toLowerCase().includes(q) ||
          c.category_name.toLowerCase().includes(q) ||
          c.tier_name.toLowerCase().includes(q),
      );
    }

    switch (filters.sort) {
      case 'price_asc':
        list.sort((a, b) => a.min_price - b.min_price);
        break;
      case 'price_desc':
        list.sort((a, b) => b.min_price - a.min_price);
        break;
      case 'newest':
        list.sort((a, b) => b.id - a.id);
        break;
      default:
        list.sort((a, b) => Number(b.is_featured) - Number(a.is_featured) || a.id - b.id);
        break;
    }

    return list;
  }

  getCakeById(id: number): (CakeWithDetails & { reviews: Review[] }) | null {
    const cake = this.data.cakes.find((c) => c.id === id);
    if (!cake) return null;
    const reviews = this.data.reviews
      .filter((r) => r.cake_id === id)
      .sort((a, b) => b.id - a.id);
    return {
      ...this.enrichCake(cake),
      reviews,
    };
  }

  addReview(input: {
    cake_id: number;
    reviewer_name: string;
    rating: number;
    comment: string;
  }): Review {
    this.data.counters.review += 1;
    const review: Review = {
      id: this.data.counters.review,
      cake_id: input.cake_id,
      reviewer_name: input.reviewer_name,
      rating: input.rating,
      comment: input.comment,
      created_at: new Date().toISOString(),
    };
    this.data.reviews.push(review);
    this.save();
    return review;
  }

  createOrder(input: {
    full_name: string;
    phone: string;
    email: string;
    delivery_address: string;
    delivery_date: string;
    cake_message: string;
    items: Array<{ cake_id: number; size_id: number; quantity: number }>;
  }): Order {
    const resolvedItems: Array<{
      cake_id: number;
      size_id: number;
      cake_name: string;
      size_label: string;
      quantity: number;
      unit_price: number;
    }> = [];

    for (const item of input.items) {
      const cake = this.data.cakes.find((c) => c.id === item.cake_id && c.is_available);
      if (!cake) {
        throw new Error(`Selected cake #${item.cake_id} is unavailable.`);
      }
      const size = this.data.cake_sizes.find(
        (s) => s.id === item.size_id && s.cake_id === item.cake_id,
      );
      if (!size) {
        throw new Error(`Invalid size selected for ${cake.name}.`);
      }
      resolvedItems.push({
        cake_id: cake.id,
        size_id: size.id,
        cake_name: cake.name,
        size_label: size.size_label,
        quantity: item.quantity,
        unit_price: size.price,
      });
    }

    const totalAmount = resolvedItems.reduce(
      (sum, item) => sum + item.unit_price * item.quantity,
      0,
    );

    this.data.counters.customer += 1;
    const customerId = this.data.counters.customer;
    const now = new Date().toISOString();

    const customer: Customer = {
      id: customerId,
      full_name: input.full_name,
      phone: input.phone,
      email: input.email,
      created_at: now,
    };
    this.data.customers.push(customer);

    this.data.counters.order += 1;
    const orderId = this.data.counters.order;

    const orderItems = resolvedItems.map((item) => {
      this.data.counters.order_item += 1;
      return {
        id: this.data.counters.order_item,
        order_id: orderId,
        ...item,
      };
    });

    const order: Order = {
      id: orderId,
      customer_id: customerId,
      customer_name: input.full_name,
      customer_phone: input.phone,
      customer_email: input.email,
      delivery_address: input.delivery_address,
      delivery_date: input.delivery_date,
      cake_message: input.cake_message,
      total_amount: totalAmount,
      status: 'Pending',
      created_at: now,
      items: orderItems,
    };

    this.data.orders.unshift(order);
    this.save();
    return order;
  }

  addMessage(input: {
    name: string;
    email: string;
    subject: string;
    message: string;
  }): ContactMessage {
    this.data.counters.message += 1;
    const msg: ContactMessage = {
      id: this.data.counters.message,
      name: input.name,
      email: input.email,
      subject: input.subject,
      message: input.message,
      created_at: new Date().toISOString(),
    };
    this.data.messages.unshift(msg);
    this.save();
    return msg;
  }

  getAdminRecord() {
    return this.data.admin;
  }

  setAdminRecord(username: string, password_hash: string): void {
    this.data.admin = {
      username,
      password_hash,
      created_at: new Date().toISOString(),
    };
    this.save();
  }

  createCake(input: {
    name: string;
    description: string;
    category_id: number;
    tier_id: number;
    flavor: string;
    image_url: string;
    is_featured: boolean;
    is_available: boolean;
    sizes: Array<{ size_label: string; price: number }>;
  }): CakeWithDetails {
    this.data.counters.cake += 1;
    const cakeId = this.data.counters.cake;
    const cake: Cake = {
      id: cakeId,
      name: input.name,
      description: input.description,
      category_id: input.category_id,
      tier_id: input.tier_id,
      flavor: input.flavor,
      image_url: input.image_url,
      is_featured: input.is_featured,
      is_available: input.is_available,
      created_at: new Date().toISOString(),
    };
    this.data.cakes.push(cake);

    for (const s of input.sizes) {
      this.data.counters.size += 1;
      this.data.cake_sizes.push({
        id: this.data.counters.size,
        cake_id: cakeId,
        size_label: s.size_label,
        price: s.price,
      });
    }

    this.save();
    return this.enrichCake(cake);
  }

  updateCake(
    cakeId: number,
    input: {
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
  ): CakeWithDetails | null {
    const idx = this.data.cakes.findIndex((c) => c.id === cakeId);
    if (idx === -1) return null;

    this.data.cakes[idx] = {
      ...this.data.cakes[idx],
      name: input.name,
      description: input.description,
      category_id: input.category_id,
      tier_id: input.tier_id,
      flavor: input.flavor,
      image_url: input.image_url,
      is_featured: input.is_featured,
      is_available: input.is_available,
    };

    this.data.cake_sizes = this.data.cake_sizes.filter((s) => s.cake_id !== cakeId);
    for (const s of input.sizes) {
      this.data.counters.size += 1;
      this.data.cake_sizes.push({
        id: this.data.counters.size,
        cake_id: cakeId,
        size_label: s.size_label,
        price: s.price,
      });
    }

    this.save();
    return this.enrichCake(this.data.cakes[idx]);
  }

  deleteCake(cakeId: number): boolean {
    const exists = this.data.cakes.some((c) => c.id === cakeId);
    if (!exists) return false;
    this.data.cakes = this.data.cakes.filter((c) => c.id !== cakeId);
    this.data.cake_sizes = this.data.cake_sizes.filter((s) => s.cake_id !== cakeId);
    this.data.reviews = this.data.reviews.filter((r) => r.cake_id !== cakeId);
    this.save();
    return true;
  }

  getOrders(): Order[] {
    return this.data.orders;
  }

  updateOrderStatus(orderId: number, status: OrderStatus): Order | null {
    const idx = this.data.orders.findIndex((o) => o.id === orderId);
    if (idx === -1) return null;
    this.data.orders[idx] = { ...this.data.orders[idx], status };
    this.save();
    return this.data.orders[idx];
  }

  getMessages(): ContactMessage[] {
    return this.data.messages;
  }

  getSummary() {
    const nonCancelledOrders = this.data.orders.filter((o) => o.status !== 'Cancelled');
    const totalRevenue = nonCancelledOrders.reduce((sum, o) => sum + o.total_amount, 0);
    return {
      totalRevenue,
      totalOrders: this.data.orders.length,
      pendingOrders: this.data.orders.filter((o) => o.status === 'Pending').length,
      deliveredOrders: this.data.orders.filter((o) => o.status === 'Delivered').length,
      activeCakes: this.data.cakes.filter((c) => c.is_available).length,
      totalMessages: this.data.messages.length,
    };
  }
}

export const store = new StoreManager();
