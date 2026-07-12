const express = require('express');
const { requireAuth } = require('../lib/middleware');
const { generateRecommendation, generateSides } = require('../lib/recommendation');
const { generateRecommendationSchema, generateSidesSchema } = require('../lib/validate');

const router = express.Router();

/**
 * POST /api/recommendations/generate
 * Generate a meal recommendation using the anti-repetition engine.
 */
router.post('/generate', requireAuth, async (req, res, next) => {
  try {
    const data = generateRecommendationSchema.parse(req.body);

    const result = await generateRecommendation({
      userId: req.user.id,
      categoryId: data.category_id,
      isVeg: data.is_veg,
      excludeEgg: data.exclude_egg,
      sessionExcludedIds: data.session_excluded_ids,
    });

    if (!result.meal) {
      return res.status(404).json({
        error: 'No meals available for the selected criteria',
        fallback_note: result.fallbackNote,
      });
    }

    res.json({
      meal: result.meal,
      fallback_note: result.fallbackNote,
    });
  } catch (err) {
    next(err);
  }
});

/**
 * POST /api/recommendations/sides
 * Generate random side dishes (chutney/gravy for breakfast, vegetables for lunch).
 */
router.post('/sides', requireAuth, async (req, res, next) => {
  try {
    const data = generateSidesSchema.parse(req.body);

    // BREAKFAST and DINNER always get chutney/gravy sides (not vegetables)
    // LUNCH can get vegetable sides based on the is_vegetable flag
    const isVegetable = data.meal_type === 'LUNCH' ? (data.is_vegetable ?? false) : false;

    const sides = await generateSides({
      count: data.count,
      sideType: data.side_type || null,
      isVegetable,
      excludeIds: data.exclude_ids,
    });

    res.json({ sides });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
