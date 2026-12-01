-- ELDO CAKES — Relational Database Schema & Seed Data
-- Designed for eldo_cakes_db (MySQL 8+ compatible reference schema)

CREATE DATABASE IF NOT EXISTS eldo_cakes_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE eldo_cakes_db;

-- 1. Categories
CREATE TABLE IF NOT EXISTS categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(80) NOT NULL UNIQUE,
  description VARCHAR(255) NOT NULL
) ENGINE=InnoDB;

-- 2. Quality Tiers
CREATE TABLE IF NOT EXISTS quality_tiers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(60) NOT NULL UNIQUE,
  description VARCHAR(255) NOT NULL
) ENGINE=InnoDB;

-- 3. Cakes
CREATE TABLE IF NOT EXISTS cakes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(140) NOT NULL,
  description TEXT NOT NULL,
  category_id INT NOT NULL,
  tier_id INT NOT NULL,
  flavor VARCHAR(120) NOT NULL,
  image_url VARCHAR(500) NOT NULL,
  is_featured TINYINT(1) NOT NULL DEFAULT 0,
  is_available TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_cakes_category FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE RESTRICT,
  CONSTRAINT fk_cakes_tier FOREIGN KEY (tier_id) REFERENCES quality_tiers(id) ON DELETE RESTRICT
) ENGINE=InnoDB;

-- 4. Cake Sizes & Pricing (KES)
CREATE TABLE IF NOT EXISTS cake_sizes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  cake_id INT NOT NULL,
  size_label VARCHAR(50) NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  CONSTRAINT fk_cake_sizes_cake FOREIGN KEY (cake_id) REFERENCES cakes(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 5. Customers
CREATE TABLE IF NOT EXISTS customers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(120) NOT NULL,
  phone VARCHAR(40) NOT NULL,
  email VARCHAR(160) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 6. Orders
CREATE TABLE IF NOT EXISTS orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  customer_id INT NOT NULL,
  delivery_address VARCHAR(255) NOT NULL,
  delivery_date DATE NOT NULL,
  cake_message VARCHAR(255) DEFAULT '',
  total_amount DECIMAL(10, 2) NOT NULL,
  status ENUM('Pending', 'Confirmed', 'Baking', 'Delivered', 'Cancelled') NOT NULL DEFAULT 'Pending',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_orders_customer FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE RESTRICT
) ENGINE=InnoDB;

-- 7. Order Items
CREATE TABLE IF NOT EXISTS order_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT NOT NULL,
  cake_id INT NOT NULL,
  size_id INT NOT NULL,
  quantity INT NOT NULL DEFAULT 1,
  unit_price DECIMAL(10, 2) NOT NULL,
  CONSTRAINT fk_order_items_order FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  CONSTRAINT fk_order_items_cake FOREIGN KEY (cake_id) REFERENCES cakes(id) ON DELETE RESTRICT,
  CONSTRAINT fk_order_items_size FOREIGN KEY (size_id) REFERENCES cake_sizes(id) ON DELETE RESTRICT
) ENGINE=InnoDB;

-- 8. Reviews
CREATE TABLE IF NOT EXISTS reviews (
  id INT AUTO_INCREMENT PRIMARY KEY,
  cake_id INT NOT NULL,
  reviewer_name VARCHAR(100) NOT NULL,
  rating TINYINT NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment TEXT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_reviews_cake FOREIGN KEY (cake_id) REFERENCES cakes(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 9. Contact Messages
CREATE TABLE IF NOT EXISTS messages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL,
  subject VARCHAR(180) NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 10. Admins
CREATE TABLE IF NOT EXISTS admins (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(80) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL
) ENGINE=InnoDB;

-- Seed Categories
INSERT INTO categories (id, name, description) VALUES
(1, 'Birthday', 'Joyful tiered sponges, confetti layers, and berry frostings for every age.'),
(2, 'Wedding', 'Elegant multi-tier centrepieces adorned with buttercream pleats and florals.'),
(3, 'Anniversary', 'Romantic heart and gold-leaf creations crafted for milestone years.'),
(4, 'Cupcakes', 'Curated gift boxes of hand-piped buttercream cupcakes in vibrant flavors.'),
(5, 'Chocolate', 'Deep Belgian cocoa sponges, mirror ganache drips, and roasted nut pralines.'),
(6, 'Fruit Cakes', 'Sun-ripened Rift Valley mangoes, passionfruit, berries, and spiced citrus.'),
(7, 'Custom/Theme Cakes', 'Sculpted buttercream and fondant cakes tailored to your celebration theme.'),
(8, 'Vegan/Eggless', '100% plant-based and eggless sponges whipped with coconut and almond cream.');

-- Seed Quality Tiers
INSERT INTO quality_tiers (id, name, description) VALUES
(1, 'Classic', 'Simple, affordable everyday celebration cakes crafted with fresh farm dairy and pure vanilla (KES 800 - 1,800).'),
(2, 'Premium', 'Richer layered flavors, artisan buttercream piping, berry compotes, and luxury fillings (KES 2,000 - 4,500).'),
(3, 'Deluxe', 'Multi-tier showstoppers, custom fondant sculpting, gold leaf, and imported Belgian couverture (KES 5,000 - 15,000).');

-- Seed 24 Cakes across all 8 categories and 3 tiers
INSERT INTO cakes (id, name, description, category_id, tier_id, flavor, image_url, is_featured, is_available) VALUES
(1, 'Raspberry Pink Velvet', 'Tender pink-tinted buttermilk sponge layered with whipped mascarpone frosting, tart Eldoret raspberry compote, and edible rose petals.', 1, 2, 'Raspberry & Mascarpone', '/src/assets/images/cake_raspberry_velvet_1796141442252.jpg', 1, 1),
(2, 'Royal Peony Wedding Tier', 'Three-tier ivory Swiss meringue buttercream and silky fondant centrepiece finished with blush sugar peonies and 24k edible gold leaf.', 2, 3, 'Madagascar Vanilla & Lemon Curd', '/src/assets/images/cake_royal_wedding_1796141443201.jpg', 1, 1),
(3, 'Belgian Dark Ganache Drip', 'Four deep cocoa layers filled with hazelnut praline mousse, coated in glossy 70% Belgian dark chocolate mirror glaze and hand-carved curls.', 5, 2, '70% Dark Chocolate & Hazelnut', '/src/assets/images/cake_belgian_chocolate_1796141444383.jpg', 1, 1),
(4, 'Tropical Mango Passionfruit', 'Light golden sponge soaked in fresh passionfruit syrup, layered with whipped chantilly and crowned with ripe Kenyan mango fans and blueberries.', 6, 2, 'Mango, Passionfruit & Cream', '/src/assets/images/cake_mango_passion_fruit_1796141443641.jpg', 1, 1),
(5, 'Eldo Artisan Cupcake Box', 'Gift box of 12 moist vanilla and lemon cupcakes crowned with raspberry, lavender, sunny lemon, and pistachio mint buttercream rosettes.', 4, 2, 'Assorted Berry, Lavender & Citrus', '/src/assets/images/cake_artisan_cupcakes_1796141444643.jpg', 1, 1),
(6, 'Classic Vanilla Sprinkle', 'Fluffy farm-butter vanilla sponge frosted in cheerful pastel buttercream with rainbow confetti sprinkles—ideal for kids and office birthdays.', 1, 1, 'Pure Vanilla Bean', 'svg:birthday-sprinkle', 0, 1),
(7, 'Golden Safari Custom Tier', 'Hand-sculpted two-tier fondant celebration cake featuring acacia silhouettes, golden savanna sunset tones, and custom milestone topper.', 7, 3, 'Salted Caramel & Vanilla', 'svg:custom-safari', 1, 1),
(8, 'Strawberry Whisper Classic', 'Light sponge kissed with local strawberry jam and swirled with pale pink cream frosting for effortless tea-time celebrations.', 1, 1, 'Fresh Strawberry & Cream', 'svg:berry-classic', 0, 1),
(9, 'Rift Valley Lavender Honey', 'Delicate floral sponge infused with wildflower honey and culinary lavender, finished in soft violet buttercream and white chocolate shards.', 3, 2, 'Lavender Honey & Lemon', 'svg:lavender-anniversary', 0, 1),
(10, 'Crimson Red Velvet Crown', 'Velvety cocoa-crimson sponge paired with tangy cream cheese icing, pistachio dust, and ruby glaze for unforgettable anniversaries.', 3, 2, 'Red Velvet & Cream Cheese', 'svg:red-velvet', 0, 1),
(11, 'Champagne Rose Grandeur', 'Three-tier blush and pearl celebration tower filled with white chocolate raspberry mousse and hand-piped pearl borders.', 3, 3, 'White Chocolate & Raspberry', 'svg:champagne-tier', 0, 1),
(12, 'Midnight Fudge Classic', 'Honest, fudgy chocolate sponge layered with smooth cocoa buttercream—a timeless, budget-friendly chocolate lover staple.', 5, 1, 'Rich Cocoa Fudge', 'svg:chocolate-classic', 0, 1),
(13, 'Triple Valrhona Opera Deluxe', 'Almond joconde sponge brushed with Kenyan AA espresso syrup, layered with dark chocolate ganache and coffee buttercream.', 5, 3, 'Espresso & Dark Chocolate', 'svg:opera-deluxe', 0, 1),
(14, 'Citrus Lemon Poppy Box (6pc)', 'Half-dozen zesty lemon-poppyseed cupcakes topped with sunny yellow cream cheese swirls and candied citrus zest.', 4, 1, 'Zesty Lemon & Poppyseed', 'svg:cupcakes-sunny', 0, 1),
(15, 'Bridal Bouquet Cupcake Tower', '24 luxury floral-piped cupcakes arranged as an edible bouquet in raspberry, ivory, and sage buttercream for showers and weddings.', 4, 3, 'Rosewater, Vanilla & Berry', 'svg:cupcakes-deluxe', 0, 1),
(16, 'Highland Spiced Carrot', 'Classic moist carrot-walnut loaf cake gently spiced with cinnamon and nutmeg, topped with smooth cream cheese glaze.', 6, 1, 'Spiced Carrot & Walnut', 'svg:fruit-carrot', 0, 1),
(17, 'Orchard Berry Crown Deluxe', 'Two-tier almond sponge overflowing with glazed strawberries, blackberries, figs, and mascarpone chantilly ribbons.', 6, 3, 'Almond & Mixed Berry', 'svg:berry-deluxe', 0, 1),
(18, 'Intimate Garden Wedding', 'Single-tier minimalist rustic buttercream wedding cake accented with fresh rosemary sprigs, white roses, and lemon curd filling.', 2, 2, 'Lemon & Elderflower', 'svg:wedding-garden', 0, 1),
(19, 'Pearl & Lace Wedding Castle', 'Four-tier grand reception centerpiece wrapped in satin fondant lacework, sugar orchids, and decadent fruitcake & chocolate tiers.', 2, 3, 'Fruitcake, Mocha & Vanilla', 'svg:wedding-grand', 0, 1),
(20, 'Pastel Unicorn Dream', 'Whimsical pastel rainbow sponge encased in lavender-pink buttercream swirls with a golden horn and hand-piped mane.', 7, 2, 'Strawberry Milkshake', 'svg:custom-unicorn', 0, 1),
(21, 'Galaxy Drip & Macaron Theme', 'Deep violet and midnight mirror-glazed custom cake topped with hand-painted macarons, sugar crystals, and metallic gold spheres.', 7, 3, 'Cookies & Dark Berry', 'svg:custom-galaxy', 0, 1),
(22, 'Eggless Vanilla Coconut Classic', 'Moist 100% eggless coconut-milk sponge frosted in airy plant-based vanilla whip—light, inclusive, and comforting.', 8, 1, 'Coconut & Vanilla', 'svg:vegan-coconut', 0, 1),
(23, 'Vegan Matcha & Mint Blossom', 'Organic ceremonial matcha and almond flour sponge layered with cool mint-avocado cacao cream and fresh pistachios.', 8, 2, 'Matcha, Mint & Pistachio', 'svg:vegan-matcha', 0, 1),
(24, 'Vegan Belgian Berry Royale', 'Two-tier plant-based dark chocolate and raspberry ganache showstopper crafted with oat cream and organic agave.', 8, 3, 'Vegan Dark Cocoa & Raspberry', 'svg:vegan-deluxe', 0, 1);

-- Seed Cake Sizes (KES)
INSERT INTO cake_sizes (cake_id, size_label, price) VALUES
(1, '1kg', 2400.00), (1, '2kg', 3800.00), (1, '3kg', 4500.00),
(2, '3kg (2-Tier)', 7500.00), (2, '5kg (3-Tier)', 11500.00), (2, '7kg (Grand)', 14800.00),
(3, '1kg', 2500.00), (3, '2kg', 3900.00), (3, '3kg', 4500.00),
(4, '1kg', 2200.00), (4, '2kg', 3400.00), (4, '3kg', 4300.00),
(5, 'Box of 12', 2200.00), (5, 'Box of 24', 4100.00),
(6, '0.5kg', 950.00), (6, '1kg', 1450.00), (6, '1.5kg', 1800.00),
(7, '2.5kg (2-Tier)', 6200.00), (7, '4kg (2-Tier)', 9400.00),
(8, '0.5kg', 900.00), (8, '1kg', 1400.00), (8, '1.5kg', 1750.00),
(9, '1kg', 2300.00), (9, '2kg', 3700.00),
(10, '1kg', 2400.00), (10, '2kg', 3900.00),
(11, '3kg (2-Tier)', 6800.00), (11, '4.5kg (3-Tier)', 10500.00),
(12, '0.5kg', 950.00), (12, '1kg', 1500.00), (12, '1.5kg', 1800.00),
(13, '2kg', 5200.00), (13, '3kg', 7400.00),
(14, 'Box of 6', 850.00), (14, 'Box of 12', 1650.00),
(15, 'Tower of 24', 5200.00), (15, 'Tower of 48', 9600.00),
(16, '0.5kg', 950.00), (16, '1kg', 1550.00),
(17, '2kg', 5400.00), (17, '3.5kg', 8200.00),
(18, '1.5kg', 2800.00), (18, '2.5kg', 4200.00),
(19, '5kg (3-Tier)', 11000.00), (19, '8kg (4-Tier)', 15000.00),
(20, '1.5kg', 2900.00), (20, '2.5kg', 4400.00),
(21, '2.5kg', 5800.00), (21, '4kg', 8900.00),
(22, '0.5kg', 950.00), (22, '1kg', 1600.00),
(23, '1kg', 2600.00), (23, '2kg', 4200.00),
(24, '2kg', 5500.00), (24, '3.5kg', 8600.00);

-- Seed Reviews
INSERT INTO reviews (cake_id, reviewer_name, rating, comment) VALUES
(1, 'Wanjiku Kamau', 5, 'Ordered the 2kg Raspberry Pink Velvet for my sister''s 30th in Elgon View. Fresh berries, balanced sweetness, and arrived right on time!'),
(2, 'Brian & Mercy Kiprop', 5, 'Our 3-tier Royal Peony cake stole the reception. Every guest asked who baked it in Eldoret.'),
(3, 'David Ochieng', 5, 'Rich dark ganache without being cloying. The roasted hazelnuts make it unforgettable.'),
(4, 'Faith Chebet', 5, 'Bright tropical mango and passionfruit flavor—everyone finished their slice in minutes.'),
(5, 'Amina Hassan', 4, 'Beautiful presentation box! The lavender and lemon cupcakes were my favorite.');
