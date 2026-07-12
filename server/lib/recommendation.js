const { query } = require('./db');

/**
 * MealMind Anti-Repetition Recommendation Engine
 *
 * Zero AI calls — fully deterministic scoring algorithm.
 *
 * Algorithm:
 * 1. Query candidates from meals matching category + veg/non-veg + egg exclusion
 * 2. Query meal_history for user's past N days
 * 3. Remove confirmed meal IDs from candidate pool
 * 4. Remove session-excluded IDs
 * 5. Score by inverse recency (longer-ago = higher score)
 * 6. Apply random jitter (0.9–1.1)
 * 7. Return highest-scored candidate
 * 8. Fallback cascade: 7d → 5d → 3d → 1d → least-recently-served
 */

const FALLBACK_WINDOWS = [7, 5, 3, 1];

/**
 * Generate a meal recommendation.
 *
 * @param {object} params
 * @param {string} params.userId - Current user ID
 * @param {number} params.categoryId - Category to pick from
 * @param {boolean} params.isVeg - true for veg, false for non-veg
 * @param {boolean} params.excludeEgg - Exclude egg-flagged items from random pool
 * @param {number[]} params.sessionExcludedIds - IDs already shown/rejected this session
 * @returns {Promise<{meal: object|null, fallbackNote: string|null}>}
 */
async function generateRecommendation({ userId, categoryId, isVeg, excludeEgg = true, sessionExcludedIds = [] }) {
  // Step 1: Get all active candidates in this category
  let candidateSql = `
    SELECT id, name, category_id, is_veg, has_egg, is_egg_based, is_side, side_type
    FROM meals
    WHERE category_id = ?
      AND is_veg = ?
      AND is_active = 1
      AND is_side = 0
  `;
  const candidateParams = [categoryId, isVeg ? 1 : 0];

  if (excludeEgg) {
    candidateSql += ` AND has_egg = 0`;
  }

  const [candidates] = await query(candidateSql, candidateParams);

  if (candidates.length === 0) {
    return { meal: null, fallbackNote: 'No dishes available in this category.' };
  }

  // Try each fallback window
  for (const window of FALLBACK_WINDOWS) {
    const result = await _scoreAndPick(userId, candidates, sessionExcludedIds, window);
    if (result) {
      const fallbackNote = window < 7
        ? `We've cycled through recent options — here's the best available pick.`
        : null;
      return { meal: result, fallbackNote };
    }
  }

  // Ultimate fallback: return least-recently-served dish
  const leastRecent = await _getLeastRecentlyServed(userId, candidates);
  return {
    meal: leastRecent || candidates[0], // If no history at all, just pick first
    fallbackNote: `We've cycled through recent options — here's the best available pick.`,
  };
}

/**
 * Score candidates and pick the best one for a given anti-repetition window.
 */
async function _scoreAndPick(userId, candidates, sessionExcludedIds, windowDays) {
  // Get meals served in the past N days
  const [history] = await query(
    `SELECT DISTINCT meal_id, MAX(served_date) as last_served
     FROM meal_history
     WHERE user_id = ? AND served_date >= DATE_SUB(CURDATE(), INTERVAL ? DAY)
     GROUP BY meal_id`,
    [userId, windowDays]
  );

  const historyMap = new Map();
  history.forEach(h => historyMap.set(h.meal_id, h.last_served));

  // Filter out history and session exclusions
  const sessionSet = new Set(sessionExcludedIds);
  const pool = candidates.filter(c =>
    !historyMap.has(c.id) && !sessionSet.has(c.id)
  );

  if (pool.length === 0) return null;

  // Score by inverse recency with jitter
  const scored = pool.map(meal => {
    // Never served in window → score 1.0
    let score = 1.0;

    // Apply random jitter (0.9 to 1.1)
    const jitter = 0.9 + Math.random() * 0.2;
    score *= jitter;

    return { meal, score };
  });

  // Sort descending by score
  scored.sort((a, b) => b.score - a.score);

  return scored[0].meal;
}

/**
 * Get the least-recently-served dish from the candidate pool.
 */
async function _getLeastRecentlyServed(userId, candidates) {
  const candidateIds = candidates.map(c => c.id);
  if (candidateIds.length === 0) return null;

  const placeholders = candidateIds.map(() => '?').join(',');
  const [rows] = await query(
    `SELECT meal_id, MAX(served_date) as last_served
     FROM meal_history
     WHERE user_id = ? AND meal_id IN (${placeholders})
     GROUP BY meal_id
     ORDER BY last_served ASC
     LIMIT 1`,
    [userId, ...candidateIds]
  );

  if (rows.length === 0) return null;

  return candidates.find(c => c.id === rows[0].meal_id) || null;
}

/**
 * Generate random side dishes.
 * No anti-repetition filter for sides.
 *
 * @param {object} params
 * @param {number} params.count - Number of sides to return
 * @param {string|null} params.sideType - 'CHUTNEY' or 'GRAVY' or null for any
 * @param {boolean} params.isVegetable - If true, pick from Vegetables category instead
 * @param {number[]} params.excludeIds - IDs to exclude
 * @returns {Promise<object[]>}
 */
async function generateSides({ count = 1, sideType = null, isVegetable = false, excludeIds = [] }) {
  let sql;
  const params = [];

  if (isVegetable) {
    // Pick from Vegetables category (is_side=1, exclude egg items)
    sql = `
      SELECT id, name, category_id, is_veg, has_egg, is_egg_based, is_side, side_type
      FROM meals
      WHERE is_side = 1
        AND is_active = 1
        AND has_egg = 0
        AND category_id = (SELECT id FROM categories WHERE name = 'Vegetables')
      ORDER BY RAND()
    `;
  } else {
    // Pick from Sides category
    sql = `
      SELECT id, name, category_id, is_veg, has_egg, is_egg_based, is_side, side_type
      FROM meals
      WHERE is_side = 1
        AND is_active = 1
        AND category_id = (SELECT id FROM categories WHERE name = 'Sides')
    `;

    if (sideType) {
      sql += ` AND side_type = ?`;
      params.push(sideType);
    }

    sql += ` ORDER BY RAND()`;
  }

  const [rows] = await query(sql, params);

  // Exclude specified IDs
  const excludeSet = new Set(excludeIds);
  const filtered = rows.filter(r => !excludeSet.has(r.id));

  // Return requested count
  return filtered.slice(0, count);
}

module.exports = { generateRecommendation, generateSides };
