const express = require('express');
const { query } = require('../lib/db');
const { requireAuth } = require('../lib/middleware');
const { confirmMealSchema } = require('../lib/validate');
const { getTodayLocalDate, formatLocalDate, addLocalDays } = require('../lib/date');

const router = express.Router();

/**
 * POST /api/history/confirm
 * Confirm a meal for a specific date + meal_type.
 * Also logs recommendation confirmation.
 */
router.post('/confirm', requireAuth, async (req, res, next) => {
  try {
    const data = confirmMealSchema.parse(req.body);

    // Remove any existing confirmation for this date + meal_type
    await query(
      'DELETE FROM meal_history WHERE user_id = ? AND served_date = ? AND meal_type = ?',
      [req.user.id, data.served_date, data.meal_type]
    );

    // Insert the main meal
    await query(
      'INSERT INTO meal_history (user_id, meal_id, meal_type, served_date) VALUES (?, ?, ?, ?)',
      [req.user.id, data.meal_id, data.meal_type, data.served_date]
    );

    // Insert side dishes if any
    if (data.sides && data.sides.length > 0) {
      const sideValues = data.sides.map(sideId =>
        [req.user.id, sideId, data.meal_type, data.served_date]
      );
      for (const params of sideValues) {
        await query(
          'INSERT INTO meal_history (user_id, meal_id, meal_type, served_date) VALUES (?, ?, ?, ?)',
          params
        );
      }
    }

    // Insert protein if selected
    if (data.protein_id !== null && data.protein_id !== undefined) {
      let resolvedProteinId = data.protein_id;

      // If protein_id is a string, look up the meal by name
      if (typeof data.protein_id === 'string') {
        const [[proteinMeal]] = await query(
          "SELECT id FROM meals WHERE name LIKE ? AND is_egg_based = 1 LIMIT 1",
          [`%${data.protein_id.replace(/_/g, ' ')}%`]
        );
        resolvedProteinId = proteinMeal ? proteinMeal.id : null;
      }

      if (resolvedProteinId) {
        await query(
          'INSERT INTO meal_history (user_id, meal_id, meal_type, served_date) VALUES (?, ?, ?, ?)',
          [req.user.id, resolvedProteinId, data.meal_type, data.served_date]
        );
      }
    }

    // Log the recommendation as confirmed
    await query(
      `INSERT INTO recommendation_logs (user_id, meal_id, meal_type, was_confirmed, was_rejected, session_date)
       VALUES (?, ?, ?, 1, 0, ?)`,
      [req.user.id, data.meal_id, data.meal_type, data.served_date]
    );

    res.json({ success: true, message: 'Meal confirmed successfully' });
  } catch (err) {
    next(err);
  }
});

/**
 * DELETE /api/history/today
 * Clear all meal confirmations for the current local day.
 */
router.delete('/today', requireAuth, async (req, res, next) => {
  try {
    const today = getTodayLocalDate();

    const [result] = await query(
      'DELETE FROM meal_history WHERE user_id = ? AND served_date = ?',
      [req.user.id, today]
    );

    res.json({ success: true, deleted: result.affectedRows, served_date: today });
  } catch (err) {
    next(err);
  }
});

/**
 * GET /api/history/today
 * Get today's confirmed meals (Breakfast, Lunch, Dinner).
 */
router.get('/today', requireAuth, async (req, res, next) => {
  try {
    const today = getTodayLocalDate();

    const [rows] = await query(
      `SELECT mh.meal_type, mh.served_date, mh.confirmed_at,
              m.id as meal_id, m.name, m.is_veg, m.has_egg, m.is_egg_based, m.is_side, m.side_type,
              c.name as category_name
       FROM meal_history mh
       JOIN meals m ON mh.meal_id = m.id
       JOIN categories c ON m.category_id = c.id
       WHERE mh.user_id = ? AND mh.served_date = ?
       ORDER BY mh.meal_type, m.is_side ASC`,
      [req.user.id, today]
    );

    // Group by meal_type
    const today_meals = {
      BREAKFAST: { main: null, sides: [], protein: null },
      LUNCH: { main: null, sides: [], protein: null },
      DINNER: { main: null, sides: [], protein: null },
    };

    rows.forEach(row => {
      const slot = today_meals[row.meal_type];
      if (!slot) return;

      if (row.is_egg_based && row.has_egg) {
        slot.protein = row;
      } else if (row.is_side) {
        slot.sides.push(row);
      } else {
        slot.main = row;
      }
    });

    res.json({ today: today_meals });
  } catch (err) {
    next(err);
  }
});

/**
 * GET /api/history/week
 * Get the current week's meal plan (Monday–Sunday).
 * Query param: start_date (optional, defaults to current week's Monday).
 */
router.get('/week', requireAuth, async (req, res, next) => {
  try {
    let startDate = req.query.start_date;

    if (!startDate) {
      // Get this week's Monday
      const now = new Date();
      const day = now.getDay();
      const diff = day === 0 ? -6 : 1 - day; // Monday = 1
      const monday = new Date(now);
      monday.setDate(now.getDate() + diff);
      startDate = formatLocalDate(monday);
    }

    // Get 7 days from start_date
    const endDate = addLocalDays(new Date(`${startDate}T00:00:00`), 6);
    const endDateStr = formatLocalDate(endDate);

    const [rows] = await query(
      `SELECT mh.meal_type, mh.served_date,
              m.id as meal_id, m.name, m.is_veg, m.has_egg, m.is_egg_based, m.is_side,
              c.name as category_name
       FROM meal_history mh
       JOIN meals m ON mh.meal_id = m.id
       JOIN categories c ON m.category_id = c.id
       WHERE mh.user_id = ? AND mh.served_date BETWEEN ? AND ?
       ORDER BY mh.served_date, mh.meal_type`,
      [req.user.id, startDate, endDateStr]
    );

    // Group by date → meal_type
    const week = {};
    for (let i = 0; i < 7; i++) {
      const d = addLocalDays(new Date(`${startDate}T00:00:00`), i);
      const dateStr = formatLocalDate(d);
      week[dateStr] = { BREAKFAST: null, LUNCH: null, DINNER: null };
    }

    rows.forEach(row => {
      const dateStr = typeof row.served_date === 'string'
        ? row.served_date
        : formatLocalDate(row.served_date);
      if (week[dateStr] && !row.is_side && !row.is_egg_based) {
        week[dateStr][row.meal_type] = row;
      }
    });

    res.json({ week, start_date: startDate });
  } catch (err) {
    next(err);
  }
});

/**
 * GET /api/history/stats
 * Weekly stats: veg days, non-veg days, planned meals count.
 */
router.get('/stats', requireAuth, async (req, res, next) => {
  try {
    let startDate = req.query.start_date;

    if (!startDate) {
      const now = new Date();
      const day = now.getDay();
      const diff = day === 0 ? -6 : 1 - day;
      const monday = new Date(now);
      monday.setDate(now.getDate() + diff);
      startDate = formatLocalDate(monday);
    }

    const endDate = addLocalDays(new Date(`${startDate}T00:00:00`), 6);
    const endDateStr = formatLocalDate(endDate);

    // Get all main meals (not sides) for the week
    const [rows] = await query(
      `SELECT DISTINCT mh.served_date, mh.meal_type, m.is_veg
       FROM meal_history mh
       JOIN meals m ON mh.meal_id = m.id
       WHERE mh.user_id = ? AND mh.served_date BETWEEN ? AND ?
         AND m.is_side = 0 AND m.is_egg_based = 0`,
      [req.user.id, startDate, endDateStr]
    );

    // Calculate stats
    const dateVegStatus = {};
    rows.forEach(row => {
      const dateStr = typeof row.served_date === 'string'
        ? row.served_date
        : formatLocalDate(row.served_date);
      if (!dateVegStatus[dateStr]) {
        dateVegStatus[dateStr] = { hasNonVeg: false };
      }
      if (!row.is_veg) {
        dateVegStatus[dateStr].hasNonVeg = true;
      }
    });

    const totalPlanned = rows.length;
    const totalSlots = 21; // 7 days × 3 meals
    let vegDays = 0;
    let nonVegDays = 0;

    Object.values(dateVegStatus).forEach(status => {
      if (status.hasNonVeg) nonVegDays++;
      else vegDays++;
    });

    res.json({
      stats: {
        veg_days: vegDays,
        nonveg_days: nonVegDays,
        planned_meals: totalPlanned,
        total_slots: totalSlots,
      },
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
