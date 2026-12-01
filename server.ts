import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';
import express from 'express';
import {
  hashPassword,
  requireAdmin,
  safeCompareText,
  signAdminJwt,
  verifyPassword,
  type AdminAuthRequest,
} from './server/auth.ts';
import { store } from './server/store.ts';
import type { OrderStatus } from './server/types.ts';

dotenv.config();

const PORT = Number(process.env.PORT) || 3000;
const UPLOADS_DIR = path.resolve(process.cwd(), 'uploads');

function ensureUploadsDir(): void {
  if (!fs.existsSync(UPLOADS_DIR)) {
    fs.mkdirSync(UPLOADS_DIR, { recursive: true });
  }
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isSafeImageUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('svg:')) return /^svg:[a-z0-9-]+$/i.test(trimmed);
  if (trimmed.startsWith('/src/assets/') || trimmed.startsWith('/uploads/')) {
    return !trimmed.includes('..');
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function isEnvAdminConfigured(): boolean {
  const envPass = process.env.ADMIN_PASSWORD?.trim();
  return Boolean(envPass && envPass.length > 0);
}

async function startServer(): Promise<void> {
  ensureUploadsDir();

  const app = express();
  app.use(express.json({ limit: '4mb' }));

  // Serve uploaded cake images safely
  app.use('/uploads', express.static(UPLOADS_DIR));

  // Health check
  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  // Public filter metadata
  app.get('/api/categories', (_req, res) => {
    res.json(store.getCategories());
  });

  app.get('/api/tiers', (_req, res) => {
    res.json(store.getTiers());
  });

  // Public cakes listing with filters
  app.get('/api/cakes', (req, res) => {
    const category = typeof req.query.category === 'string' ? req.query.category : undefined;
    const tier = typeof req.query.tier === 'string' ? req.query.tier : undefined;
    const search = typeof req.query.search === 'string' ? req.query.search : undefined;
    const sort = typeof req.query.sort === 'string' ? req.query.sort : undefined;
    const featured = req.query.featured === 'true' || req.query.featured === '1';

    const minRaw = typeof req.query.min === 'string' && req.query.min !== '' ? Number(req.query.min) : undefined;
    const maxRaw = typeof req.query.max === 'string' && req.query.max !== '' ? Number(req.query.max) : undefined;

    const cakes = store.queryCakes({
      category,
      tier,
      min: minRaw,
      max: maxRaw,
      search,
      sort,
      featured,
    });
    res.json(cakes);
  });

  // Single cake detail with sizes and reviews
  app.get('/api/cakes/:id', (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'Invalid cake ID.' });
      return;
    }
    const cake = store.getCakeById(id);
    if (!cake) {
      res.status(404).json({ error: 'Cake not found.' });
      return;
    }
    res.json(cake);
  });

  // Submit a customer review
  app.post('/api/reviews', (req, res) => {
    const cakeId = Number(req.body?.cake_id);
    const reviewerName = String(req.body?.reviewer_name ?? '').trim();
    const rating = Number(req.body?.rating);
    const comment = String(req.body?.comment ?? '').trim();

    if (!Number.isInteger(cakeId) || cakeId <= 0 || !store.getCakeById(cakeId)) {
      res.status(400).json({ error: 'Please select a valid cake to review.' });
      return;
    }
    if (reviewerName.length < 2 || reviewerName.length > 80) {
      res.status(400).json({ error: 'Please enter your name (2 to 80 characters).' });
      return;
    }
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      res.status(400).json({ error: 'Rating must be between 1 and 5 stars.' });
      return;
    }
    if (comment.length < 5 || comment.length > 600) {
      res.status(400).json({ error: 'Please write a short review (5 to 600 characters).' });
      return;
    }

    const review = store.addReview({
      cake_id: cakeId,
      reviewer_name: reviewerName,
      rating,
      comment,
    });
    res.status(201).json(review);
  });

  // Place a cake order
  app.post('/api/orders', (req, res) => {
    const fullName = String(req.body?.full_name ?? '').trim();
    const phone = String(req.body?.phone ?? '').trim();
    const email = String(req.body?.email ?? '').trim();
    const deliveryAddress = String(req.body?.delivery_address ?? '').trim();
    const deliveryDate = String(req.body?.delivery_date ?? '').trim();
    const cakeMessage = String(req.body?.cake_message ?? '').trim().slice(0, 140);
    const rawItems = Array.isArray(req.body?.items) ? req.body.items : [];

    if (fullName.length < 2 || fullName.length > 100) {
      res.status(400).json({ error: 'Please enter your full name.' });
      return;
    }
    if (phone.length < 7 || phone.length > 30) {
      res.status(400).json({ error: 'Please enter a valid phone number.' });
      return;
    }
    if (!isValidEmail(email)) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }
    if (deliveryAddress.length < 5 || deliveryAddress.length > 250) {
      res.status(400).json({ error: 'Please provide a complete delivery address in Eldoret or nearby.' });
      return;
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(deliveryDate)) {
      res.status(400).json({ error: 'Please choose a valid delivery date.' });
      return;
    }
    if (rawItems.length === 0) {
      res.status(400).json({ error: 'Your order bag is empty.' });
      return;
    }

    const items: Array<{ cake_id: number; size_id: number; quantity: number }> = [];
    for (const entry of rawItems) {
      const cakeId = Number(entry?.cake_id);
      const sizeId = Number(entry?.size_id);
      const quantity = Number(entry?.quantity);
      if (
        !Number.isInteger(cakeId) ||
        !Number.isInteger(sizeId) ||
        !Number.isInteger(quantity) ||
        quantity < 1 ||
        quantity > 25
      ) {
        res.status(400).json({ error: 'Invalid cart item or quantity (1 to 25).' });
        return;
      }
      items.push({ cake_id: cakeId, size_id: sizeId, quantity });
    }

    try {
      const order = store.createOrder({
        full_name: fullName,
        phone,
        email,
        delivery_address: deliveryAddress,
        delivery_date: deliveryDate,
        cake_message: cakeMessage,
        items,
      });
      res.status(201).json(order);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to place order.';
      res.status(400).json({ error: message });
    }
  });

  // Save contact message
  app.post('/api/contact', (req, res) => {
    const name = String(req.body?.name ?? '').trim();
    const email = String(req.body?.email ?? '').trim();
    const subject = String(req.body?.subject ?? '').trim();
    const message = String(req.body?.message ?? '').trim();

    if (name.length < 2 || name.length > 100) {
      res.status(400).json({ error: 'Please enter your name.' });
      return;
    }
    if (!isValidEmail(email)) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }
    if (subject.length < 3 || subject.length > 150) {
      res.status(400).json({ error: 'Please enter a subject (at least 3 characters).' });
      return;
    }
    if (message.length < 10 || message.length > 2000) {
      res.status(400).json({ error: 'Please enter a message (at least 10 characters).' });
      return;
    }

    const saved = store.addMessage({ name, email, subject, message });
    res.status(201).json(saved);
  });

  // Admin configuration & authentication status
  app.get('/api/admin/status', (_req, res) => {
    const envManaged = isEnvAdminConfigured();
    const storedAdmin = store.getAdminRecord();
    const configured = envManaged || Boolean(storedAdmin);
    res.json({
      configured,
      needsSetup: !configured,
      envManaged,
      defaultUsername: envManaged
        ? process.env.ADMIN_USERNAME?.trim() || 'admin'
        : storedAdmin?.username || 'admin',
    });
  });

  // One-time first-run admin claim route (locked once claimed or env password is set)
  app.post('/api/admin/setup', (req, res) => {
    if (isEnvAdminConfigured() || store.getAdminRecord()) {
      res.status(409).json({
        error: 'Admin account is already configured. Please sign in.',
      });
      return;
    }

    const username = String(req.body?.username ?? 'admin').trim();
    const password = String(req.body?.password ?? '');

    if (!/^[a-zA-Z0-9_.-]{3,40}$/.test(username)) {
      res.status(400).json({
        error: 'Username must be 3 to 40 letters, numbers, dots, or underscores.',
      });
      return;
    }
    if (password.length < 8 || password.length > 128) {
      res.status(400).json({
        error: 'Please choose an admin password of at least 8 characters.',
      });
      return;
    }

    const hashed = hashPassword(password);
    store.setAdminRecord(username, hashed);
    const token = signAdminJwt(username);
    res.status(201).json({ token, username });
  });

  // Admin login
  app.post('/api/admin/login', (req, res) => {
    const username = String(req.body?.username ?? '').trim();
    const password = String(req.body?.password ?? '');

    if (!username || !password) {
      res.status(400).json({ error: 'Username and password are required.' });
      return;
    }

    if (isEnvAdminConfigured()) {
      const expectedUser = process.env.ADMIN_USERNAME?.trim() || 'admin';
      const expectedPass = process.env.ADMIN_PASSWORD?.trim() || '';
      if (!safeCompareText(username, expectedUser) || !safeCompareText(password, expectedPass)) {
        res.status(401).json({ error: 'Invalid admin credentials.' });
        return;
      }
      const token = signAdminJwt(expectedUser);
      res.json({ token, username: expectedUser });
      return;
    }

    const storedAdmin = store.getAdminRecord();
    if (!storedAdmin) {
      res.status(409).json({
        error: 'No admin account claimed yet. Complete first-run admin setup first.',
      });
      return;
    }

    if (
      !safeCompareText(username, storedAdmin.username) ||
      !verifyPassword(password, storedAdmin.password_hash)
    ) {
      res.status(401).json({ error: 'Invalid admin credentials.' });
      return;
    }

    const token = signAdminJwt(storedAdmin.username);
    res.json({ token, username: storedAdmin.username });
  });

  // Protected Admin routes
  app.get('/api/admin/summary', requireAdmin, (_req: AdminAuthRequest, res) => {
    res.json(store.getSummary());
  });

  app.get('/api/admin/cakes', requireAdmin, (_req: AdminAuthRequest, res) => {
    res.json(store.queryCakes({ includeUnavailable: true }));
  });

  app.post('/api/admin/upload', requireAdmin, (req: AdminAuthRequest, res) => {
    const dataUrl = String(req.body?.dataUrl ?? '');
    const match = /^data:(image\/(png|jpeg|jpg|webp));base64,([A-Za-z0-9+/=]+)$/.exec(
      dataUrl,
    );
    if (!match) {
      res.status(400).json({
        error: 'Please upload a valid PNG, JPEG, or WebP image file.',
      });
      return;
    }

    const ext = match[2] === 'jpeg' ? 'jpg' : match[2];
    const buffer = Buffer.from(match[3], 'base64');
    if (buffer.length > 2 * 1024 * 1024) {
      res.status(400).json({ error: 'Image size must be 2 MB or smaller.' });
      return;
    }

    const safeFileName = `cake-${crypto.randomUUID()}.${ext}`;
    const targetPath = path.resolve(UPLOADS_DIR, safeFileName);
    if (!targetPath.startsWith(UPLOADS_DIR + path.sep)) {
      res.status(400).json({ error: 'Invalid upload destination.' });
      return;
    }

    fs.writeFileSync(targetPath, buffer);
    res.status(201).json({ imageUrl: `/uploads/${safeFileName}` });
  });

  app.post('/api/admin/cakes', requireAdmin, (req: AdminAuthRequest, res) => {
    const parsed = validateCakePayload(req.body);
    if ('error' in parsed) {
      res.status(400).json({ error: parsed.error });
      return;
    }
    const created = store.createCake(parsed);
    res.status(201).json(created);
  });

  app.put('/api/admin/cakes/:id', requireAdmin, (req: AdminAuthRequest, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'Invalid cake ID.' });
      return;
    }
    const parsed = validateCakePayload(req.body);
    if ('error' in parsed) {
      res.status(400).json({ error: parsed.error });
      return;
    }
    const updated = store.updateCake(id, parsed);
    if (!updated) {
      res.status(404).json({ error: 'Cake not found.' });
      return;
    }
    res.json(updated);
  });

  app.delete('/api/admin/cakes/:id', requireAdmin, (req: AdminAuthRequest, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'Invalid cake ID.' });
      return;
    }
    const deleted = store.deleteCake(id);
    if (!deleted) {
      res.status(404).json({ error: 'Cake not found.' });
      return;
    }
    res.json({ ok: true });
  });

  app.get('/api/admin/orders', requireAdmin, (_req: AdminAuthRequest, res) => {
    res.json(store.getOrders());
  });

  app.put('/api/admin/orders/:id', requireAdmin, (req: AdminAuthRequest, res) => {
    const id = Number(req.params.id);
    const status = String(req.body?.status ?? '') as OrderStatus;
    const allowed: OrderStatus[] = [
      'Pending',
      'Confirmed',
      'Baking',
      'Delivered',
      'Cancelled',
    ];

    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'Invalid order ID.' });
      return;
    }
    if (!allowed.includes(status)) {
      res.status(400).json({ error: 'Invalid order status.' });
      return;
    }
    const updated = store.updateOrderStatus(id, status);
    if (!updated) {
      res.status(404).json({ error: 'Order not found.' });
      return;
    }
    res.json(updated);
  });

  app.get('/api/admin/messages', requireAdmin, (_req: AdminAuthRequest, res) => {
    res.json(store.getMessages());
  });

  // Frontend Vite middleware in dev, static dist in production
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ELDO CAKES server running on http://0.0.0.0:${PORT}`);
  });
}

function validateCakePayload(body: Record<string, unknown>):
  | {
      name: string;
      description: string;
      category_id: number;
      tier_id: number;
      flavor: string;
      image_url: string;
      is_featured: boolean;
      is_available: boolean;
      sizes: Array<{ size_label: string; price: number }>;
    }
  | { error: string } {
  const name = String(body?.name ?? '').trim();
  const description = String(body?.description ?? '').trim();
  const categoryId = Number(body?.category_id);
  const tierId = Number(body?.tier_id);
  const flavor = String(body?.flavor ?? '').trim();
  const imageUrl = String(body?.image_url ?? 'svg:birthday-sprinkle').trim();
  const isFeatured = Boolean(body?.is_featured);
  const isAvailable = body?.is_available === undefined ? true : Boolean(body.is_available);
  const rawSizes = Array.isArray(body?.sizes) ? body.sizes : [];

  if (name.length < 2 || name.length > 120) {
    return { error: 'Cake name must be between 2 and 120 characters.' };
  }
  if (description.length < 10 || description.length > 1000) {
    return { error: 'Description must be between 10 and 1000 characters.' };
  }
  if (!store.getCategories().some((c) => c.id === categoryId)) {
    return { error: 'Please select a valid category.' };
  }
  if (!store.getTiers().some((t) => t.id === tierId)) {
    return { error: 'Please select a valid quality tier.' };
  }
  if (flavor.length < 2 || flavor.length > 100) {
    return { error: 'Please specify the cake flavor.' };
  }
  if (!isSafeImageUrl(imageUrl)) {
    return { error: 'Please provide a valid image upload, preset artwork, or http(s) URL.' };
  }
  if (rawSizes.length === 0) {
    return { error: 'Please include at least one size and price in KES.' };
  }

  const sizes: Array<{ size_label: string; price: number }> = [];
  for (const s of rawSizes) {
    const label = String((s as Record<string, unknown>)?.size_label ?? '').trim();
    const price = Number((s as Record<string, unknown>)?.price);
    if (!label || label.length > 40 || Number.isNaN(price) || price < 100 || price > 250000) {
      return { error: 'Each size needs a valid label and price between KES 100 and 250,000.' };
    }
    sizes.push({ size_label: label, price });
  }

  return {
    name,
    description,
    category_id: categoryId,
    tier_id: tierId,
    flavor,
    image_url: imageUrl,
    is_featured: isFeatured,
    is_available: isAvailable,
    sizes,
  };
}

startServer().catch((err) => {
  console.error('Failed to start ELDO CAKES server:', err);
  process.exit(1);
});
