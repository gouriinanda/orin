import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { z } from 'zod';
import { getDb } from './db.js';
import {
  verifyPassword,
  createSession,
  destroySession,
  getSessionCookieHeader,
  clearSessionCookieHeader,
  getAuthenticatedAdmin,
  requireAdmin,
} from './auth.js';
import {
  PRICING_PACKAGES,
  CUSTOM_MODULE_PRICE,
  ENQUIRY_STATUSES,
  calculateEstimate,
} from './pricing.js';
import { sendEnquiryNotification } from './email.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export function createApp() {
  const app = express();
  const db = getDb();

  app.set('trust proxy', 1);

  app.use(
    helmet({
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          scriptSrc: ["'self'", "'unsafe-inline'"],
          styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
          fontSrc: ["'self'", 'https://fonts.gstatic.com', 'data:'],
          imgSrc: ["'self'", 'data:', 'blob:'],
          connectSrc: ["'self'"],
        },
      },
      crossOriginEmbedderPolicy: false,
    })
  );

  const allowedOrigin = process.env.CORS_ORIGIN || 'http://localhost:5173';
  app.use(
    cors({
      origin: (origin, callback) => {
        if (!origin || origin === allowedOrigin || process.env.NODE_ENV !== 'production') {
          callback(null, true);
        } else {
          callback(new Error('Not allowed by CORS'));
        }
      },
      credentials: true,
    })
  );

  app.use(express.json({ limit: '100kb' }));

  const enquiryLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 20,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: 'Too many enquiries submitted. Please try again later.' },
  });

  const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 15,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: 'Too many login attempts. Please try again later.' },
  });

  // Health check
  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'orin-studio-api' });
  });

  // Public pricing catalog
  app.get('/api/pricing', (_req, res) => {
    res.json({
      packages: Object.values(PRICING_PACKAGES),
      customModulePrice: CUSTOM_MODULE_PRICE,
    });
  });

  // Server-side authoritative pricing calculator endpoint
  const calcSchema = z.object({
    selectedPackage: z.enum(['starter', 'standard', 'premium', '']).optional().default(''),
    pricingType: z.enum(['founding', 'regular']).optional().default('founding'),
    customModulesCount: z.number().int().min(0).max(20).optional().default(0),
  });

  app.post('/api/pricing/calculate', (req, res) => {
    const parsed = calcSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: 'Invalid pricing parameters', details: parsed.error.flatten() });
    }
    const estimate = calculateEstimate(parsed.data);
    return res.json(estimate);
  });

  // Public enquiry submission
  const enquirySchema = z.object({
    customerName: z.string().trim().min(2, 'Name is required').max(120),
    businessName: z.string().trim().max(160).optional().default(''),
    whatsappNumber: z
      .string()
      .trim()
      .min(8, 'Valid WhatsApp number is required')
      .max(24)
      .regex(/^[+\d\s()-]+$/, 'Enter a valid phone number'),
    email: z
      .string()
      .trim()
      .max(160)
      .optional()
      .default('')
      .refine((v) => v === '' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), {
        message: 'Enter a valid email address',
      }),
    interestedService: z.string().trim().min(2, 'Please select a service').max(100),
    selectedPackage: z.enum(['starter', 'standard', 'premium', '']).optional().default(''),
    pricingType: z.enum(['founding', 'regular']).optional().default('founding'),
    customModulesCount: z.coerce.number().int().min(0).max(20).optional().default(0),
    customModulesNotes: z.string().trim().max(500).optional().default(''),
    requirements: z.string().trim().min(5, 'Please tell us briefly about your project').max(3000),
    // Simple honeypot for spam bots
    website: z.string().max(0).optional().default(''),
  });

  app.post('/api/enquiries', enquiryLimiter, async (req, res) => {
    const parsed = enquirySchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: 'Please check the form fields and try again.',
        fieldErrors: parsed.error.flatten().fieldErrors,
      });
    }

    const data = parsed.data;
    const estimate = calculateEstimate({
      selectedPackage: data.selectedPackage,
      pricingType: data.pricingType,
      customModulesCount: data.customModulesCount,
    });

    const referenceId = `ORIN-${new Date().getFullYear()}-${crypto
      .randomBytes(3)
      .toString('hex')
      .toUpperCase()}`;

    try {
      const stmt = db.prepare(`
        INSERT INTO enquiries (
          reference_id, customer_name, business_name, whatsapp_number, email,
          interested_service, selected_package, pricing_type,
          custom_modules_count, custom_modules_notes,
          package_price, modules_cost, savings, estimated_price,
          requirements, status
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'New')
      `);

      const info = stmt.run(
        referenceId,
        data.customerName,
        data.businessName,
        data.whatsappNumber,
        data.email,
        data.interestedService,
        estimate.packageId || '',
        estimate.pricingType,
        estimate.customModulesCount,
        data.customModulesNotes,
        estimate.packagePrice,
        estimate.modulesCost,
        estimate.savings,
        estimate.estimatedTotal,
        data.requirements
      );

      const saved = db.prepare('SELECT * FROM enquiries WHERE id = ?').get(info.lastInsertRowid);

      // Fire-and-forget email notification (does not fail request if SMTP is unconfigured)
      sendEnquiryNotification(saved).catch((err) => {
        console.error('[Email] Failed to send notification:', err.message);
      });

      return res.status(201).json({
        message: 'Enquiry received. We will review it and reach out soon.',
        enquiry: {
          referenceId: saved.reference_id,
          estimatedPrice: saved.estimated_price,
          savings: saved.savings,
          selectedPackage: saved.selected_package,
          pricingType: saved.pricing_type,
          customModulesCount: saved.custom_modules_count,
          status: saved.status,
          createdAt: saved.created_at,
        },
      });
    } catch (err) {
      console.error('[Enquiry] DB error:', err);
      return res.status(500).json({ error: 'Could not save your enquiry right now. Please try again.' });
    }
  });

  // Admin auth routes
  const loginSchema = z.object({
    email: z.string().trim().email(),
    password: z.string().min(1),
  });

  app.post('/api/admin/login', authLimiter, (req, res) => {
    const parsed = loginSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: 'Valid email and password are required.' });
    }

    const email = parsed.data.email.toLowerCase();
    const user = db.prepare('SELECT id, email, password_hash FROM admin_users WHERE email = ?').get(email);
    if (!user || !verifyPassword(parsed.data.password, user.password_hash)) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const { token, expiresAt } = createSession(user.id, db);
    res.setHeader('Set-Cookie', getSessionCookieHeader(token, expiresAt));
    return res.json({ admin: { id: user.id, email: user.email } });
  });

  app.post('/api/admin/logout', (req, res) => {
    const admin = getAuthenticatedAdmin(req, db);
    if (admin) {
      destroySession(admin.sessionId, db);
    }
    res.setHeader('Set-Cookie', clearSessionCookieHeader());
    return res.json({ ok: true });
  });

  app.get('/api/admin/me', (req, res) => {
    const admin = getAuthenticatedAdmin(req, db);
    if (!admin) {
      return res.status(401).json({ error: 'Not authenticated' });
    }
    return res.json({ admin: { id: admin.id, email: admin.email } });
  });

  // Protected admin enquiry routes
  app.get('/api/admin/enquiries', requireAdmin, (req, res) => {
    const search = typeof req.query.search === 'string' ? req.query.search.trim() : '';
    const status = typeof req.query.status === 'string' ? req.query.status.trim() : '';

    let query = 'SELECT * FROM enquiries WHERE 1=1';
    const params = [];

    if (status && ENQUIRY_STATUSES.includes(status)) {
      query += ' AND status = ?';
      params.push(status);
    }

    if (search) {
      query += ' AND (customer_name LIKE ? OR business_name LIKE ? OR reference_id LIKE ? OR whatsapp_number LIKE ?)';
      const like = `%${search}%`;
      params.push(like, like, like, like);
    }

    query += ' ORDER BY created_at DESC, id DESC';

    const rows = db.prepare(query).all(...params);
    const countsRows = db
      .prepare('SELECT status, COUNT(*) AS count FROM enquiries GROUP BY status')
      .all();

    const stats = {
      total: 0,
      byStatus: Object.fromEntries(ENQUIRY_STATUSES.map((s) => [s, 0])),
    };
    for (const r of countsRows) {
      stats.byStatus[r.status] = r.count;
      stats.total += r.count;
    }

    return res.json({ enquiries: rows, stats, statuses: ENQUIRY_STATUSES });
  });

  app.get('/api/admin/enquiries/:id', requireAdmin, (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
      return res.status(400).json({ error: 'Invalid enquiry ID' });
    }
    const row = db.prepare('SELECT * FROM enquiries WHERE id = ?').get(id);
    if (!row) {
      return res.status(404).json({ error: 'Enquiry not found' });
    }
    return res.json({ enquiry: row });
  });

  const updateEnquirySchema = z.object({
    status: z.enum(['New', 'Contacted', 'Discussion', 'Proposal sent', 'Converted', 'Closed']).optional(),
    internalNotes: z.string().max(4000).optional(),
  });

  app.patch('/api/admin/enquiries/:id', requireAdmin, (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
      return res.status(400).json({ error: 'Invalid enquiry ID' });
    }
    const parsed = updateEnquirySchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: 'Invalid update payload', details: parsed.error.flatten() });
    }

    const existing = db.prepare('SELECT * FROM enquiries WHERE id = ?').get(id);
    if (!existing) {
      return res.status(404).json({ error: 'Enquiry not found' });
    }

    const nextStatus = parsed.data.status ?? existing.status;
    const nextNotes = parsed.data.internalNotes ?? existing.internal_notes;

    db.prepare(
      "UPDATE enquiries SET status = ?, internal_notes = ?, updated_at = datetime('now') WHERE id = ?"
    ).run(nextStatus, nextNotes, id);

    const updated = db.prepare('SELECT * FROM enquiries WHERE id = ?').get(id);
    return res.json({ enquiry: updated });
  });

  app.delete('/api/admin/enquiries/:id', requireAdmin, (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
      return res.status(400).json({ error: 'Invalid enquiry ID' });
    }
    const info = db.prepare('DELETE FROM enquiries WHERE id = ?').run(id);
    if (info.changes === 0) {
      return res.status(404).json({ error: 'Enquiry not found' });
    }
    return res.json({ ok: true });
  });

  // Serve built frontend in production
  const distPath = path.resolve(__dirname, '..', 'dist');
  if (fs.existsSync(distPath)) {
    app.use(express.static(distPath));
    app.get(/^(?!\/api).*/, (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  // Error handler
  app.use((err, _req, res, _next) => {
    console.error('[Server Error]:', err.message);
    res.status(500).json({ error: 'Internal server error' });
  });

  return app;
}

if (process.argv[1] === __filename) {
  const port = Number(process.env.PORT || 3001);
  const app = createApp();
  app.listen(port, () => {
    console.log(`Orin Studio API listening on http://localhost:${port}`);
  });
}
