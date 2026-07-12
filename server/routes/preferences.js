const express = require('express');
const { query } = require('../lib/db');
const { requireAuth } = require('../lib/middleware');
const { preferencesSchema } = require('../lib/validate');

const router = express.Router();

/**
 * GET /api/preferences
 * Get current user's onboarding preferences.
 */
router.get('/', requireAuth, async (req, res, next) => {
  try {
    const [prefs] = await query(
      'SELECT household_size, food_type, cooking_style, updated_at FROM user_preferences WHERE user_id = ?',
      [req.user.id]
    );

    res.json({ preferences: prefs[0] || null });
  } catch (err) {
    next(err);
  }
});

/**
 * PUT /api/preferences
 * Save/update onboarding preferences.
 */
router.put('/', requireAuth, async (req, res, next) => {
  try {
    const data = preferencesSchema.parse(req.body);

    const cookingStyleJson = JSON.stringify(data.cooking_style);

    // Upsert: insert or update on duplicate user_id
    await query(
      `INSERT INTO user_preferences (user_id, household_size, food_type, cooking_style)
       VALUES (?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE
         household_size = VALUES(household_size),
         food_type = VALUES(food_type),
         cooking_style = VALUES(cooking_style),
         updated_at = CURRENT_TIMESTAMP`,
      [req.user.id, data.household_size, data.food_type, cookingStyleJson]
    );

    const [prefs] = await query(
      'SELECT household_size, food_type, cooking_style, updated_at FROM user_preferences WHERE user_id = ?',
      [req.user.id]
    );

    res.json({ preferences: prefs[0] });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
