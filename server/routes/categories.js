const express = require('express');
const { query } = require('../lib/db');
const { requireAuth } = require('../lib/middleware');

const router = express.Router();

/**
 * GET /api/categories
 * List all categories.
 */
router.get('/', requireAuth, async (req, res, next) => {
  try {
    const [categories] = await query('SELECT * FROM categories ORDER BY id');
    res.json({ categories });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
