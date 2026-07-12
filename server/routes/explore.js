const express = require('express');
const { query } = require('../lib/db');
const { requireAuth } = require('../lib/middleware');
const { exploreAddSchema } = require('../lib/validate');
const { getTodayLocalDate } = require('../lib/date');

const router = express.Router();

/**
 * POST /api/explore/add
 * Add a custom dish to the menu and optionally confirm it as today's meal.
 */
router.post('/add', requireAuth, async (req, res, next) => {
  try {
    const data = exploreAddSchema.parse(req.body);

    // Insert into custom_dishes
    await query(
      `INSERT INTO custom_dishes (user_id, name, meal_type, is_veg, category_id)
       VALUES (?, ?, ?, ?, ?)`,
      [req.user.id, data.name, data.meal_type, data.is_veg ? 1 : 0, data.category_id]
    );

    // Also insert into meals table so it appears in the menu
    let categoryId = data.category_id;
    if (!categoryId) {
      // Default to a matching category based on meal_type and veg
      const [cats] = await query(
        `SELECT id FROM categories WHERE meal_type = ? AND veg_type = ? LIMIT 1`,
        [data.meal_type, data.is_veg ? 'VEG' : 'NON_VEG']
      );
      categoryId = cats.length > 0 ? cats[0].id : 1;
    }

    const [mealResult] = await query(
      `INSERT INTO meals (name, category_id, is_veg, is_custom)
       VALUES (?, ?, ?, 1)`,
      [data.name, categoryId, data.is_veg ? 1 : 0]
    );

    const mealId = mealResult.insertId;

    let historyEntry = null;

    // Optionally confirm as today's meal
    if (data.confirm_today) {
      const servedDate = data.served_date || getTodayLocalDate();

      // Remove existing confirmation for this slot
      await query(
        'DELETE FROM meal_history WHERE user_id = ? AND served_date = ? AND meal_type = ?',
        [req.user.id, servedDate, data.meal_type]
      );

      await query(
        'INSERT INTO meal_history (user_id, meal_id, meal_type, served_date) VALUES (?, ?, ?, ?)',
        [req.user.id, mealId, data.meal_type, servedDate]
      );

      historyEntry = { meal_id: mealId, meal_type: data.meal_type, served_date: servedDate };
    }

    res.status(201).json({
      dish: { id: mealId, name: data.name, is_veg: data.is_veg, is_custom: true },
      history_entry: historyEntry,
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
