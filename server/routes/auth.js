const express = require('express');
const { createId } = require('@paralleldrive/cuid2');
const { query } = require('../lib/db');
const { hashPassword, comparePassword, signToken } = require('../lib/auth');
const { requireAuth } = require('../lib/middleware');
const { signupSchema, loginSchema } = require('../lib/validate');

const router = express.Router();

/**
 * POST /api/auth/signup
 * Create a new user account.
 */
router.post('/signup', async (req, res, next) => {
  try {
    const data = signupSchema.parse(req.body);

    // Check if email already exists
    const [existing] = await query('SELECT id FROM users WHERE email = ?', [data.email]);
    if (existing.length > 0) {
      return res.status(409).json({ error: 'An account with this email already exists' });
    }

    const id = createId();
    const passwordHash = await hashPassword(data.password);

    await query(
      'INSERT INTO users (id, name, email, password_hash) VALUES (?, ?, ?, ?)',
      [id, data.name, data.email, passwordHash]
    );

    const token = signToken({ id, email: data.email, name: data.name });

    res.status(201).json({
      token,
      user: { id, name: data.name, email: data.email },
    });
  } catch (err) {
    next(err);
  }
});

/**
 * POST /api/auth/login
 * Authenticate user and return JWT.
 */
router.post('/login', async (req, res, next) => {
  try {
    const data = loginSchema.parse(req.body);

    const [users] = await query(
      'SELECT id, name, email, password_hash FROM users WHERE email = ?',
      [data.email]
    );

    if (users.length === 0) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const user = users[0];
    const valid = await comparePassword(data.password, user.password_hash);
    if (!valid) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    // Check if user has completed onboarding
    const [prefs] = await query(
      'SELECT id FROM user_preferences WHERE user_id = ?',
      [user.id]
    );

    const token = signToken({ id: user.id, email: user.email, name: user.name });

    res.json({
      token,
      user: { id: user.id, name: user.name, email: user.email },
      hasPreferences: prefs.length > 0,
    });
  } catch (err) {
    next(err);
  }
});

/**
 * GET /api/auth/me
 * Get current user profile from JWT.
 */
router.get('/me', requireAuth, async (req, res, next) => {
  try {
    const [users] = await query(
      'SELECT id, name, email, created_at FROM users WHERE id = ?',
      [req.user.id]
    );

    if (users.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    const [prefs] = await query(
      'SELECT household_size, food_type, cooking_style, updated_at FROM user_preferences WHERE user_id = ?',
      [req.user.id]
    );

    res.json({
      user: users[0],
      preferences: prefs[0] || null,
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
