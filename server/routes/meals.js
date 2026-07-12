const express = require('express');
const { query } = require('../lib/db');
const { requireAuth } = require('../lib/middleware');
const { createMealSchema, updateMealSchema } = require('../lib/validate');

const router = express.Router();

/**
 * GET /api/meals
 * List meals with optional filters.
 * Query params: category_id, is_veg, is_active, search, is_side
 */
router.get('/', requireAuth, async (req, res, next) => {
  try {
    let sql = `
      SELECT m.*, c.name as category_name, c.meal_type, c.veg_type
      FROM meals m
      JOIN categories c ON m.category_id = c.id
      WHERE 1=1
    `;
    const params = [];

    if (req.query.category_id) {
      sql += ' AND m.category_id = ?';
      params.push(parseInt(req.query.category_id));
    }

    if (req.query.is_veg !== undefined) {
      sql += ' AND m.is_veg = ?';
      params.push(req.query.is_veg === 'true' ? 1 : 0);
    }

    if (req.query.is_active !== undefined) {
      sql += ' AND m.is_active = ?';
      params.push(req.query.is_active === 'true' ? 1 : 0);
    }

    if (req.query.is_side !== undefined) {
      sql += ' AND m.is_side = ?';
      params.push(req.query.is_side === 'true' ? 1 : 0);
    }

    if (req.query.search) {
      sql += ' AND m.name LIKE ?';
      params.push(`%${req.query.search}%`);
    }

    sql += ' ORDER BY c.name, m.name';

    const [meals] = await query(sql, params);

    res.json({ meals });
  } catch (err) {
    next(err);
  }
});

/**
 * GET /api/meals/:id
 * Get a single meal by ID.
 */
router.get('/:id', requireAuth, async (req, res, next) => {
  try {
    const [meals] = await query(
      `SELECT m.*, c.name as category_name, c.meal_type, c.veg_type
       FROM meals m
       JOIN categories c ON m.category_id = c.id
       WHERE m.id = ?`,
      [parseInt(req.params.id)]
    );

    if (meals.length === 0) {
      return res.status(404).json({ error: 'Meal not found' });
    }

    res.json({ meal: meals[0] });
  } catch (err) {
    next(err);
  }
});

/**
 * POST /api/meals
 * Create a new custom meal.
 */
router.post('/', requireAuth, async (req, res, next) => {
  try {
    const data = createMealSchema.parse(req.body);

    const [result] = await query(
      `INSERT INTO meals (name, category_id, is_veg, has_egg, is_egg_based, is_side, side_type, is_custom)
       VALUES (?, ?, ?, ?, ?, ?, ?, 1)`,
      [data.name, data.category_id, data.is_veg ? 1 : 0, data.has_egg ? 1 : 0,
       data.is_egg_based ? 1 : 0, data.is_side ? 1 : 0, data.side_type]
    );

    const [meals] = await query(
      `SELECT m.*, c.name as category_name FROM meals m
       JOIN categories c ON m.category_id = c.id
       WHERE m.id = ?`,
      [result.insertId]
    );

    res.status(201).json({ meal: meals[0] });
  } catch (err) {
    next(err);
  }
});

/**
 * PUT /api/meals/:id
 * Update a meal (name, active status).
 */
router.put('/:id', requireAuth, async (req, res, next) => {
  try {
    const data = updateMealSchema.parse(req.body);
    const mealId = parseInt(req.params.id);

    const setClauses = [];
    const params = [];

    if (data.name !== undefined) {
      setClauses.push('name = ?');
      params.push(data.name);
    }
    if (data.is_active !== undefined) {
      setClauses.push('is_active = ?');
      params.push(data.is_active ? 1 : 0);
    }

    params.push(mealId);

    await query(
      `UPDATE meals SET ${setClauses.join(', ')} WHERE id = ?`,
      params
    );

    const [meals] = await query(
      `SELECT m.*, c.name as category_name FROM meals m
       JOIN categories c ON m.category_id = c.id
       WHERE m.id = ?`,
      [mealId]
    );

    if (meals.length === 0) {
      return res.status(404).json({ error: 'Meal not found' });
    }

    res.json({ meal: meals[0] });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
